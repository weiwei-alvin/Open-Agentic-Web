import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { CATALOG, DISCIPLINES, FEATURED_COURSES, QUIZ, SKILLS, filterCourses, recommend } from "../course-finder.js";
import { MICRO_MODULE_INDEX } from "../micro-modules-index.js";

test("catalog is the real courses: Backward Design + 14 micro-modules", () => {
  assert.equal(CATALOG.length, 15);
  assert.equal(DISCIPLINES.length, 16);
  for (const m of MICRO_MODULE_INDEX) {
    const found = CATALOG.find((c) => c.id === m.id);
    assert.ok(found, m.id);
    assert.equal(found.title, m.title);
    assert.equal(found.estimatedMinutes, m.estimatedMinutes);
  }
  for (const c of CATALOG) {
    assert.ok(SKILLS[c.domainId], c.id);
    assert.ok(DISCIPLINES.includes(c.discipline), c.discipline);
    assert.equal(c.href, `#course=${c.id}`);
  }
});

test("finder filters by query, discipline, skill, and time", () => {
  assert.equal(filterCourses().length, 15);
  assert.ok(filterCourses({ query: "grammar" }).some((c) => c.title.includes("Grammar as a Choice")));
  assert.ok(filterCourses({ query: "課程設計" }).length >= 2);
  const byDiscipline = filterCourses({ discipline: "課程設計 Curriculum Design" });
  assert.ok(byDiscipline.length >= 2 && byDiscipline.every((c) => c.discipline.startsWith("課程設計")));
  const bySkill = filterCourses({ skill: "d10-assessment-and-feedback" });
  assert.equal(bySkill.length, 2);
  assert.ok(filterCourses({ maxMinutes: 30 }).every((c) => c.estimatedMinutes <= 30));
  assert.equal(filterCourses({ query: "zzzz-no-match" }).length, 0);
});

test("every quiz option maps to a real course and known skill area", () => {
  assert.equal(QUIZ.length, 8);
  for (const q of QUIZ) {
    assert.ok(q.options.length >= 3, q.id);
    for (const opt of q.options) {
      assert.ok(CATALOG.some((c) => c.id === opt.courseId), `${q.id}: ${opt.courseId}`);
      assert.ok(SKILLS[opt.domainId], `${q.id}: ${opt.domainId}`);
      assert.ok(opt.why.length > 0);
    }
  }
});

test("recommendations follow answers, carry rationale, and never rank", () => {
  const answers = { "q-grammar-use": 1, "q-unit": 1, "q-feedback": 0 };
  const { courses, shortfallAreas, answered } = recommend(answers);
  assert.equal(answered, 3);
  assert.equal(courses[0].id, "backward-design-for-language-teachers");
  assert.ok(courses.length <= 3);
  for (const c of courses) assert.ok(c.rationale.length > 0, c.id);
  assert.ok(shortfallAreas.some((a) => a.domainId === "d05-curriculum-design"));
  assert.doesNotMatch(JSON.stringify({ courses, shortfallAreas }), /rank|score|certif/i);
  assert.deepEqual(recommend({}), { courses: [], shortfallAreas: [], answered: 0 });
});

test("featured learning: four Academy courses, full finder and quiz in Academy", async () => {
  assert.equal(FEATURED_COURSES.length, 4);
  assert.equal(FEATURED_COURSES[0].id, "backward-design-for-language-teachers");
  assert.equal(new Set(FEATURED_COURSES.map((c) => c.discipline)).size, 4, "across disciplines");
  const page = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const featured = page.slice(page.indexOf('id="featured"'), page.indexOf('id="find"'));
  assert.match(featured, /Featured learning/);
  assert.equal((featured.match(/class="featured-course/g) || []).length, 4);
  for (const c of FEATURED_COURSES) {
    assert.ok(featured.includes(c.title), c.id);
    assert.ok(featured.includes(c.discipline), c.id);
    assert.ok(featured.includes(`About ${c.estimatedMinutes} min`), c.id);
    assert.ok(featured.includes(c.topic), c.id);
    assert.ok(featured.includes(c.outcome), c.id);
    assert.ok(featured.includes(`href="#course=${c.id}"`), c.id);
  }
  assert.match(featured, /href="#find">Explore all courses in the Academy/);
  assert.ok(!featured.includes('id="course-finder"'), "full search remains separate from featured section");
  const academy = page.slice(page.indexOf('id="academy"'), page.indexOf('id="diagnostic"'));
  assert.ok(academy.includes('id="find"') && academy.includes('id="course-finder"'));
  assert.ok(!academy.includes('id="diagnostic-quiz"'), "quiz is a standalone diagnostic flow");
  const diagnostic = page.slice(page.indexOf('id="diagnostic"'), page.indexOf('id="course-reader"'));
  assert.ok(diagnostic.includes('id="quiz-heading"') && diagnostic.includes('id="diagnostic-quiz"'));
  assert.ok(page.indexOf('id="featured"') > page.indexOf('id="start"'));
  const js = await readFile(new URL("../course-finder.js", import.meta.url), "utf8");
  assert.match(js, /self-reflection guide/);
  assert.match(js, /not a validated assessment/);
  assert.match(js, /no score, ranking, or certification/);
  assert.match(js, /nothing is saved or sent/);
  assert.doesNotMatch(js, /localStorage|fetch\(/);
});
