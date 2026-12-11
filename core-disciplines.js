// Core disciplines summary for site actions. Canonical data: core-disciplines.json.
export const CORE_DISCIPLINES = {
  "id": "oew-core-disciplines",
  "version": "0.1.0",
  "status": "approved",
  "dataUrl": "core-disciplines.json",
  "hierarchyLevels": [
    "L1 Domain 知識領域",
    "L2 Discipline 核心學科",
    "L3 Module 課程模組",
    "L4 Course 課程",
    "L5 Unit 學習單元",
    "L6 Knowledge Node 知識節點"
  ],
  "competencyLayer": "D01-D15 competency domains are a cross-cutting competency layer mapped onto disciplines, not a hierarchy level.",
  "knowledgeAreas": [
    {
      "id": "AREA-01",
      "level": 1,
      "titleZh": "教育基礎",
      "titleEn": "Foundations of Education",
      "disciplineIds": [
        "DISC-01",
        "DISC-02",
        "DISC-03",
        "DISC-04"
      ]
    },
    {
      "id": "AREA-02",
      "level": 1,
      "titleZh": "語言教學基礎",
      "titleEn": "Foundations of Language Teaching",
      "disciplineIds": [
        "DISC-05",
        "DISC-06",
        "DISC-07",
        "DISC-08"
      ]
    },
    {
      "id": "AREA-03",
      "level": 1,
      "titleZh": "課程與教學",
      "titleEn": "Curriculum and Instruction",
      "disciplineIds": [
        "DISC-09",
        "DISC-10",
        "DISC-11",
        "DISC-12"
      ]
    },
    {
      "id": "AREA-04",
      "level": 1,
      "titleZh": "課室與專業發展",
      "titleEn": "Classroom Practice and Professional Development",
      "disciplineIds": [
        "DISC-13",
        "DISC-14",
        "DISC-15",
        "DISC-16"
      ]
    }
  ],
  "disciplines": [
    {
      "id": "DISC-01",
      "level": 2,
      "parentId": "AREA-01",
      "titleZh": "教育學基礎",
      "titleEn": "Foundations of Education",
      "competencyDomainCodes": [
        "D15",
        "D03",
        "D13"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [],
      "suggestedSequence": 1,
      "status": "approved"
    },
    {
      "id": "DISC-02",
      "level": 2,
      "parentId": "AREA-01",
      "titleZh": "教育心理學",
      "titleEn": "Educational Psychology",
      "competencyDomainCodes": [
        "D03",
        "D12"
      ],
      "relatedModuleIds": [
        "micro-learner-context-cambridge-learning-and-learner"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-01"
      ],
      "suggestedSequence": 3,
      "status": "approved"
    },
    {
      "id": "DISC-03",
      "level": 2,
      "parentId": "AREA-01",
      "titleZh": "學習科學",
      "titleEn": "Learning Sciences",
      "competencyDomainCodes": [
        "D03",
        "D02",
        "D06"
      ],
      "relatedModuleIds": [
        "micro-learner-context-cambridge-learning-and-learner",
        "micro-assessment-evidence-feedback-that-works"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-02"
      ],
      "suggestedSequence": 5,
      "status": "approved"
    },
    {
      "id": "DISC-04",
      "level": 2,
      "parentId": "AREA-01",
      "titleZh": "教育哲學與倫理",
      "titleEn": "Philosophy and Ethics of Education",
      "competencyDomainCodes": [
        "D15",
        "D13",
        "D12"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-01"
      ],
      "suggestedSequence": 4,
      "status": "approved"
    },
    {
      "id": "DISC-05",
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "英語語言學",
      "titleEn": "English Linguistics",
      "competencyDomainCodes": [
        "D01",
        "D04"
      ],
      "relatedModuleIds": [
        "micro-language-expertise-jazzing-up-grammar",
        "micro-language-expertise-phonemic-chart-activities"
      ],
      "prerequisiteDisciplineIds": [],
      "suggestedSequence": 2,
      "status": "approved"
    },
    {
      "id": "DISC-06",
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "第二語言習得",
      "titleEn": "Second Language Acquisition",
      "competencyDomainCodes": [
        "D02",
        "D03",
        "D08"
      ],
      "relatedModuleIds": [
        "micro-learner-context-cambridge-learning-and-learner",
        "micro-language-expertise-jazzing-up-grammar"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-03",
        "DISC-05"
      ],
      "suggestedSequence": 6,
      "status": "approved"
    },
    {
      "id": "DISC-07",
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "語言教學法",
      "titleEn": "Language Teaching Methodology",
      "competencyDomainCodes": [
        "D07",
        "D08",
        "D06"
      ],
      "relatedModuleIds": [
        "micro-classroom-interaction-asking-questions",
        "micro-classroom-interaction-collaborative-classroom",
        "micro-language-expertise-jazzing-up-grammar"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-06"
      ],
      "suggestedSequence": 7,
      "status": "approved"
    },
    {
      "id": "DISC-08",
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "英語學科教學專業",
      "titleEn": "English Subject Pedagogy",
      "competencyDomainCodes": [
        "D08",
        "D04",
        "D07",
        "D01"
      ],
      "relatedModuleIds": [
        "micro-language-expertise-phonemic-chart-activities",
        "micro-language-expertise-jazzing-up-grammar",
        "micro-classroom-interaction-asking-questions"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-05",
        "DISC-07"
      ],
      "suggestedSequence": 8,
      "status": "approved"
    },
    {
      "id": "DISC-09",
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "課程設計",
      "titleEn": "Curriculum Design",
      "competencyDomainCodes": [
        "D05",
        "D06",
        "D10"
      ],
      "relatedModuleIds": [
        "MOD-C01",
        "micro-instructional-design-ucsd-course-design"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-01",
        "DISC-03"
      ],
      "suggestedSequence": 9,
      "status": "approved"
    },
    {
      "id": "DISC-10",
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "教學設計",
      "titleEn": "Instructional Design",
      "competencyDomainCodes": [
        "D06",
        "D05",
        "D03"
      ],
      "relatedModuleIds": [
        "MOD-C01",
        "micro-instructional-design-ucsd-course-design",
        "micro-instructional-design-cast-udl-guidelines"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-03",
        "DISC-09"
      ],
      "suggestedSequence": 10,
      "status": "approved"
    },
    {
      "id": "DISC-11",
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "教材設計與教育科技",
      "titleEn": "Materials Design and Educational Technology",
      "competencyDomainCodes": [
        "D09",
        "D14",
        "D06"
      ],
      "relatedModuleIds": [
        "micro-technology-ai-unesco-teacher-framework",
        "micro-technology-ai-digcompedu-framework"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-10"
      ],
      "suggestedSequence": 12,
      "status": "approved"
    },
    {
      "id": "DISC-12",
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "教育評量與語言測驗",
      "titleEn": "Educational Assessment and Language Testing",
      "competencyDomainCodes": [
        "D10",
        "D05"
      ],
      "relatedModuleIds": [
        "micro-assessment-evidence-cambridge-formative-assessment-kit",
        "micro-assessment-evidence-feedback-that-works",
        "MOD-C01"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-09",
        "DISC-10"
      ],
      "suggestedSequence": 11,
      "status": "approved"
    },
    {
      "id": "DISC-13",
      "level": 2,
      "parentId": "AREA-04",
      "titleZh": "班級經營與課室互動",
      "titleEn": "Classroom Management and Interaction",
      "competencyDomainCodes": [
        "D11",
        "D07",
        "D12"
      ],
      "relatedModuleIds": [
        "micro-classroom-interaction-collaborative-classroom",
        "micro-classroom-interaction-asking-questions"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-02",
        "DISC-07"
      ],
      "suggestedSequence": 13,
      "status": "approved"
    },
    {
      "id": "DISC-14",
      "level": 2,
      "parentId": "AREA-04",
      "titleZh": "差異化與融合教育",
      "titleEn": "Differentiation and Inclusive Education",
      "competencyDomainCodes": [
        "D12",
        "D03",
        "D09"
      ],
      "relatedModuleIds": [
        "micro-learner-context-mixed-ability-needs-analysis",
        "micro-instructional-design-cast-udl-guidelines"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-02",
        "DISC-10"
      ],
      "suggestedSequence": 14,
      "status": "approved"
    },
    {
      "id": "DISC-15",
      "level": 2,
      "parentId": "AREA-04",
      "titleZh": "教育研究方法",
      "titleEn": "Educational Research Methods",
      "competencyDomainCodes": [
        "D15",
        "D10",
        "D03"
      ],
      "relatedModuleIds": [
        "micro-ethics-reflection-classroom-action-research"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-03",
        "DISC-12"
      ],
      "suggestedSequence": 15,
      "status": "approved"
    },
    {
      "id": "DISC-16",
      "level": 2,
      "parentId": "AREA-04",
      "titleZh": "教學實習與反思實踐",
      "titleEn": "Teaching Practicum and Reflective Practice",
      "competencyDomainCodes": [
        "D15",
        "D11",
        "D10",
        "D07"
      ],
      "relatedModuleIds": [
        "micro-ethics-reflection-taking-responsibility-pd",
        "micro-ethics-reflection-classroom-action-research"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-07",
        "DISC-13",
        "DISC-15"
      ],
      "suggestedSequence": 16,
      "status": "approved"
    }
  ],
  "exampleBranch": {
    "note": "Worked example branch under DISC-09 課程設計 showing L3-L6. Existing Backward Design pilot (MOD-C01) is the L4 course.",
    "nodes": [
      {
        "id": "L3-DISC09-01",
        "level": 3,
        "levelName": "Module 課程模組",
        "parentId": "DISC-09",
        "titleZh": "課程設計理論與架構",
        "titleEn": "Curriculum Design Theory and Architecture",
        "status": "approved"
      },
      {
        "id": "MOD-C01",
        "level": 4,
        "levelName": "Course 課程",
        "parentId": "L3-DISC09-01",
        "parentDisciplineId": "DISC-09",
        "titleZh": "逆向設計",
        "titleEn": "Backward Design for Language Teachers",
        "status": "approved",
        "dataUrl": "backward-design-module.json"
      },
      {
        "id": "MOD-C01-U1",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段一：確認期望結果",
        "titleEn": "UbD Stage 1 — Identify Desired Results",
        "status": "approved"
      },
      {
        "id": "MOD-C01-U2",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段二：決定可接受證據",
        "titleEn": "UbD Stage 2 — Determine Acceptable Evidence",
        "status": "approved"
      },
      {
        "id": "MOD-C01-U3",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段三：規劃學習經驗",
        "titleEn": "UbD Stage 3 — Plan Learning Experiences",
        "status": "approved"
      },
      {
        "id": "KN-MODC01-TRANSFER-GOALS",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "遷移目標",
        "titleEn": "Transfer Goals",
        "status": "approved"
      },
      {
        "id": "KN-MODC01-ESSENTIAL-QUESTIONS",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "核心問題",
        "titleEn": "Essential Questions",
        "status": "approved"
      },
      {
        "id": "KN-MODC01-UNDERSTANDING",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "持久理解",
        "titleEn": "Understanding",
        "status": "approved"
      },
      {
        "id": "KN-MODC01-PERFORMANCE-EVIDENCE",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U2",
        "titleZh": "表現證據",
        "titleEn": "Performance Evidence",
        "status": "approved"
      },
      {
        "id": "KN-MODC01-SCAFFOLD-RELEASE",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U3",
        "titleZh": "支架撤除",
        "titleEn": "Scaffold Release",
        "status": "approved"
      }
    ]
  },
  "assetClassification": [
    {
      "assetId": "micro-learner-context-mixed-ability-needs-analysis",
      "title": "One Lesson, Many Entry Points: Planning for Mixed-Ability Language Classes",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-14",
      "parentDisciplineId": "DISC-14",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-learner-context-cambridge-learning-and-learner",
      "title": "Seeing the Learner Behind the Silence: How Language Learning Actually Progresses",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-06",
      "parentDisciplineId": "DISC-06",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-language-expertise-jazzing-up-grammar",
      "title": "Grammar as a Choice, Not a Rule List: Teaching Form, Meaning, and Use Together",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-05",
      "parentDisciplineId": "DISC-05",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-language-expertise-phonemic-chart-activities",
      "title": "Hearing the Difference First: Pronunciation Teaching Built on Sound Contrasts",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-08",
      "parentDisciplineId": "DISC-08",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-instructional-design-ucsd-course-design",
      "title": "Start from the Evidence: Aligning Goals, Assessment, and Activities",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-09",
      "parentDisciplineId": "DISC-09",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-instructional-design-cast-udl-guidelines",
      "title": "Designing More Than One Door into a Language Task",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-14",
      "parentDisciplineId": "DISC-14",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-classroom-interaction-asking-questions",
      "title": "Questions That Give Thinking Room to Happen",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-07",
      "parentDisciplineId": "DISC-07",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-classroom-interaction-collaborative-classroom",
      "title": "Structuring Pair and Group Work So Everyone Speaks",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-13",
      "parentDisciplineId": "DISC-13",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-assessment-evidence-cambridge-formative-assessment-kit",
      "title": "Small Evidence, Timely Decisions: Formative Assessment in Language Lessons",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-12",
      "parentDisciplineId": "DISC-12",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-assessment-evidence-feedback-that-works",
      "title": "Feedback Learners Can Act On",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-12",
      "parentDisciplineId": "DISC-12",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-technology-ai-unesco-teacher-framework",
      "title": "Decide Before You Delegate: Auditing AI Output in the Language Classroom",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-11",
      "parentDisciplineId": "DISC-11",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-technology-ai-digcompedu-framework",
      "title": "Choose the Tool After the Purpose: A Digital Resource Decision Routine",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-11",
      "parentDisciplineId": "DISC-11",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-ethics-reflection-taking-responsibility-pd",
      "title": "Own One Small Step: A Four-Week Professional Growth Plan",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-16",
      "parentDisciplineId": "DISC-16",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    },
    {
      "assetId": "micro-ethics-reflection-classroom-action-research",
      "title": "One Puzzle, One Lesson, One Decision: Micro-Inquiry for Language Teachers",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-15",
      "parentDisciplineId": "DISC-15",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under its primary discipline; creator-approved 2026-12-11."
    }
  ]
};
