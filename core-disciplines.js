// Core disciplines summary for site actions. Canonical data: core-disciplines.json.
export const CORE_DISCIPLINES = {
  "id": "oew-core-disciplines",
  "version": "0.2.0",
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
      "numeral": "I",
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
      "numeral": "II",
      "level": 1,
      "titleZh": "語言教育專精",
      "titleEn": "Language Education Specialization",
      "disciplineIds": [
        "DISC-05",
        "DISC-06",
        "DISC-07",
        "DISC-08",
        "DISC-17",
        "DISC-18"
      ]
    },
    {
      "id": "AREA-03",
      "numeral": "III",
      "level": 1,
      "titleZh": "課程與教學",
      "titleEn": "Curriculum and Instruction",
      "disciplineIds": [
        "DISC-09",
        "DISC-10",
        "DISC-11",
        "DISC-12",
        "DISC-19"
      ]
    },
    {
      "id": "AREA-04",
      "numeral": "IV",
      "level": 1,
      "titleZh": "課室與教育實踐",
      "titleEn": "Classroom and Educational Practice",
      "disciplineIds": [
        "DISC-13",
        "DISC-14",
        "DISC-16"
      ]
    },
    {
      "id": "AREA-05",
      "numeral": "V",
      "level": 1,
      "titleZh": "教師專業與教育治理",
      "titleEn": "Teacher Professionalism and Educational Governance",
      "disciplineIds": [
        "DISC-15",
        "DISC-20",
        "DISC-21"
      ]
    }
  ],
  "disciplines": [
    {
      "id": "DISC-01",
      "number": 1,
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
      "status": "approved",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-02",
      "number": 2,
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
      "suggestedSequence": 2,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-03",
      "number": 3,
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
      "suggestedSequence": 3,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-04",
      "number": 4,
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
      "status": "approved",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-05",
      "number": 5,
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
      "suggestedSequence": 5,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-06",
      "number": 6,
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
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-07",
      "number": 7,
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
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-08",
      "number": 8,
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
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-17",
      "number": 9,
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "教師語言能力與課堂語言",
      "titleEn": "Teacher Language Proficiency and Classroom Language",
      "competencyDomainCodes": [
        "D04",
        "D01",
        "D08"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-05"
      ],
      "suggestedSequence": 9,
      "status": "structure-adopted-content-pending-review",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-18",
      "number": 10,
      "level": 2,
      "parentId": "AREA-02",
      "titleZh": "語言測驗與評量",
      "titleEn": "Language Testing and Assessment",
      "competencyDomainCodes": [
        "D10",
        "D01",
        "D02"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-05",
        "DISC-06"
      ],
      "suggestedSequence": 10,
      "status": "structure-adopted-content-pending-review",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-09",
      "number": 11,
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
      "suggestedSequence": 11,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-10",
      "number": 12,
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
      "suggestedSequence": 12,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-11",
      "number": 13,
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "教材設計與資源發展",
      "titleEn": "Materials Design and Resource Development",
      "competencyDomainCodes": [
        "D09",
        "D06",
        "D12"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-10"
      ],
      "suggestedSequence": 13,
      "status": "approved",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-12",
      "number": 14,
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "教育評量",
      "titleEn": "Educational Assessment",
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
      "suggestedSequence": 14,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-19",
      "number": 15,
      "level": 2,
      "parentId": "AREA-03",
      "titleZh": "數位教育與人工智慧",
      "titleEn": "Digital Education and Artificial Intelligence",
      "competencyDomainCodes": [
        "D14",
        "D09",
        "D15"
      ],
      "relatedModuleIds": [
        "micro-technology-ai-unesco-teacher-framework",
        "micro-technology-ai-digcompedu-framework"
      ],
      "prerequisiteDisciplineIds": [
        "DISC-10"
      ],
      "suggestedSequence": 15,
      "status": "structure-adopted-content-pending-review",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-13",
      "number": 16,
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
      "suggestedSequence": 16,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-14",
      "number": 17,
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
      "suggestedSequence": 17,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-16",
      "number": 18,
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
      "suggestedSequence": 18,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-15",
      "number": 19,
      "level": 2,
      "parentId": "AREA-05",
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
      "suggestedSequence": 19,
      "status": "approved",
      "courseCoverage": "has-related-courses"
    },
    {
      "id": "DISC-20",
      "number": 20,
      "level": 2,
      "parentId": "AREA-05",
      "titleZh": "教育政策、法規與學生權益",
      "titleEn": "Educational Policy, Law, and Student Rights",
      "competencyDomainCodes": [
        "D15",
        "D13",
        "D12"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-01",
        "DISC-04"
      ],
      "suggestedSequence": 20,
      "status": "structure-adopted-content-pending-review",
      "courseCoverage": "no-dedicated-course-yet"
    },
    {
      "id": "DISC-21",
      "number": 21,
      "level": 2,
      "parentId": "AREA-05",
      "titleZh": "教師專業關係、職涯與福祉",
      "titleEn": "Professional Relationships, Career, and Teacher Wellbeing",
      "competencyDomainCodes": [
        "D15",
        "D11",
        "D13"
      ],
      "relatedModuleIds": [],
      "prerequisiteDisciplineIds": [
        "DISC-16"
      ],
      "suggestedSequence": 21,
      "status": "structure-adopted-content-pending-review",
      "courseCoverage": "no-dedicated-course-yet"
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
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "MOD-C01",
        "level": 4,
        "levelName": "Course 課程",
        "parentId": "L3-DISC09-01",
        "parentDisciplineId": "DISC-09",
        "titleZh": "逆向設計",
        "titleEn": "Backward Design for Language Teachers",
        "status": "pilot-pending-human-approval",
        "dataUrl": "backward-design-module.json"
      },
      {
        "id": "MOD-C01-U1",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段一：確認期望結果",
        "titleEn": "UbD Stage 1 — Identify Desired Results",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "MOD-C01-U2",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段二：決定可接受證據",
        "titleEn": "UbD Stage 2 — Determine Acceptable Evidence",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "MOD-C01-U3",
        "level": 5,
        "levelName": "Unit 學習單元",
        "parentId": "MOD-C01",
        "titleZh": "階段三：規劃學習經驗",
        "titleEn": "UbD Stage 3 — Plan Learning Experiences",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "KN-MODC01-TRANSFER-GOALS",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "遷移目標",
        "titleEn": "Transfer Goals",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "KN-MODC01-ESSENTIAL-QUESTIONS",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "核心問題",
        "titleEn": "Essential Questions",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "KN-MODC01-UNDERSTANDING",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U1",
        "titleZh": "持久理解",
        "titleEn": "Understanding",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "KN-MODC01-PERFORMANCE-EVIDENCE",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U2",
        "titleZh": "表現證據",
        "titleEn": "Performance Evidence",
        "status": "approved-structure-content-pending-review"
      },
      {
        "id": "KN-MODC01-SCAFFOLD-RELEASE",
        "level": 6,
        "levelName": "Knowledge Node 知識節點",
        "parentId": "MOD-C01-U3",
        "titleZh": "支架撤除",
        "titleEn": "Scaffold Release",
        "status": "approved-structure-content-pending-review"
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
      "parentId": "DISC-19",
      "parentDisciplineId": "DISC-19",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under 數位教育與人工智慧 (DISC-19) after the 2026-12-12 discipline revision; related course, not a dedicated discipline course."
    },
    {
      "assetId": "micro-technology-ai-digcompedu-framework",
      "title": "Choose the Tool After the Purpose: A Digital Resource Decision Routine",
      "level": 4,
      "levelName": "Course 課程",
      "parentId": "DISC-19",
      "parentDisciplineId": "DISC-19",
      "classificationNote": "Original OEW micro-learning module classified as an L4 course under 數位教育與人工智慧 (DISC-19) after the 2026-12-12 discipline revision; related course, not a dedicated discipline course."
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
