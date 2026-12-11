// Knowledge graph summary + pathway traversal. Canonical data: knowledge-graph.json.
export const KNOWLEDGE_GRAPH = {
  "id": "oew-knowledge-graph",
  "version": "0.2.0",
  "status": "approved",
  "dataUrl": "knowledge-graph.json",
  "nodeCount": 63,
  "edgeCount": 57,
  "relationTypes": [
    "prerequisite",
    "part-of",
    "applies-to",
    "assessed-by",
    "supports",
    "contrasts"
  ],
  "doctrine": {
    "skeletonNotFixedOrder": "21 門核心學科是知識骨架，不是固定修課順序；學習路徑依教師證據、短板與脈絡生成。",
    "graphNotCatalog": "同一 L6 知識節點只建置一次，以 id 被多個學科、課程與學習路徑引用；關係以 typed edges 表達。",
    "competencyCore": "專業能力架構（D01–D15）是整個系統的核心，而非課程目錄；課程與節點都對應回能力領域。",
    "components": [
      {
        "id": "curriculum-map",
        "titleZh": "課程地圖",
        "titleEn": "Curriculum Map",
        "dataUrl": "curriculum-map.json"
      },
      {
        "id": "knowledge-graph",
        "titleZh": "知識圖譜",
        "titleEn": "Knowledge Graph",
        "dataUrl": "knowledge-graph.json"
      },
      {
        "id": "competency-framework",
        "titleZh": "專業能力架構（系統核心）",
        "titleEn": "Competency Framework (system core)",
        "dataUrl": "competency-framework.json"
      },
      {
        "id": "resource-library",
        "titleZh": "開放教育資源庫",
        "titleEn": "Resource Library",
        "dataUrl": "resources.json"
      },
      {
        "id": "learning-pathways",
        "titleZh": "個人化學習路徑",
        "titleEn": "Learning Pathways",
        "dataUrl": "micro-modules.json"
      }
    ],
    "hierarchy": "L1 Domain 知識領域 → L2 Discipline 核心學科 → L3 Module 課程模組 → L4 Course 課程 → L5 Unit 學習單元 → L6 Knowledge Node 知識節點"
  },
  "learningPathwayHook": {
    "description": "路徑生成可沿 node → competencyDomainCodes → courseIds 遍歷：由診斷短板對應能力領域，找到引用該能力的知識節點，再找到教授該節點的課程。",
    "traversal": [
      "diagnosis priority competency (D01-D15)",
      "nodes whose competencyDomainCodes include it",
      "node.courseIds (L4 courses)",
      "approved micro-modules only"
    ],
    "approvalGate": "Creator-approved courses may be recommended in a pathway; pending-human-approval courses are review-only and must not be recommended. External resources remain reference-only."
  },
  "nodes": [
    {
      "id": "KN-EDUCATION-PURPOSE",
      "titleZh": "教育目的",
      "titleEn": "Purpose of Education",
      "primaryDisciplineId": "DISC-01",
      "referencedByDisciplineIds": [
        "DISC-01",
        "DISC-04",
        "DISC-09"
      ],
      "competencyDomainCodes": [
        "D15",
        "D05"
      ],
      "courseIds": []
    },
    {
      "id": "KN-EDUCATIONAL-EQUITY",
      "titleZh": "教育公平",
      "titleEn": "Educational Equity",
      "primaryDisciplineId": "DISC-01",
      "referencedByDisciplineIds": [
        "DISC-01",
        "DISC-04",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D12",
        "D13",
        "D15"
      ],
      "courseIds": [
        "micro-learner-context-mixed-ability-needs-analysis"
      ]
    },
    {
      "id": "KN-TEACHER-AGENCY",
      "titleZh": "教師自主",
      "titleEn": "Teacher Agency",
      "primaryDisciplineId": "DISC-01",
      "referencedByDisciplineIds": [
        "DISC-01",
        "DISC-04",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": [
        "micro-ethics-reflection-taking-responsibility-pd",
        "micro-technology-ai-digcompedu-framework",
        "micro-technology-ai-unesco-teacher-framework"
      ]
    },
    {
      "id": "KN-LEARNER-MOTIVATION",
      "titleZh": "學習動機",
      "titleEn": "Learner Motivation",
      "primaryDisciplineId": "DISC-02",
      "referencedByDisciplineIds": [
        "DISC-02",
        "DISC-07",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D03",
        "D11"
      ],
      "courseIds": [
        "micro-learner-context-cambridge-learning-and-learner"
      ]
    },
    {
      "id": "KN-SELF-EFFICACY",
      "titleZh": "自我效能",
      "titleEn": "Self-Efficacy",
      "primaryDisciplineId": "DISC-02",
      "referencedByDisciplineIds": [
        "DISC-02",
        "DISC-12",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D03",
        "D10"
      ],
      "courseIds": [
        "micro-ethics-reflection-taking-responsibility-pd"
      ]
    },
    {
      "id": "KN-PSYCHOLOGICAL-SAFETY",
      "titleZh": "心理安全感",
      "titleEn": "Psychological Safety",
      "primaryDisciplineId": "DISC-02",
      "referencedByDisciplineIds": [
        "DISC-02",
        "DISC-13",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D11",
        "D12"
      ],
      "courseIds": [
        "micro-classroom-interaction-asking-questions",
        "micro-classroom-interaction-collaborative-classroom"
      ]
    },
    {
      "id": "KN-COGNITIVE-LOAD",
      "titleZh": "認知負荷",
      "titleEn": "Cognitive Load",
      "primaryDisciplineId": "DISC-03",
      "referencedByDisciplineIds": [
        "DISC-03",
        "DISC-10",
        "DISC-06"
      ],
      "competencyDomainCodes": [
        "D03",
        "D06"
      ],
      "courseIds": [
        "micro-classroom-interaction-asking-questions"
      ]
    },
    {
      "id": "KN-RETRIEVAL-PRACTICE",
      "titleZh": "提取練習",
      "titleEn": "Retrieval Practice",
      "primaryDisciplineId": "DISC-03",
      "referencedByDisciplineIds": [
        "DISC-03",
        "DISC-06",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D02",
        "D03",
        "D10"
      ],
      "courseIds": [
        "micro-language-expertise-phonemic-chart-activities"
      ]
    },
    {
      "id": "KN-TRANSFER",
      "titleZh": "學習遷移",
      "titleEn": "Transfer of Learning",
      "primaryDisciplineId": "DISC-03",
      "referencedByDisciplineIds": [
        "DISC-03",
        "DISC-09",
        "DISC-12",
        "DISC-06"
      ],
      "competencyDomainCodes": [
        "D02",
        "D03",
        "D05",
        "D10"
      ],
      "courseIds": [
        "MOD-C01",
        "micro-instructional-design-ucsd-course-design"
      ]
    },
    {
      "id": "KN-LEARNER-DIGNITY",
      "titleZh": "學習者尊嚴",
      "titleEn": "Learner Dignity",
      "primaryDisciplineId": "DISC-04",
      "referencedByDisciplineIds": [
        "DISC-04",
        "DISC-01",
        "DISC-12",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D12",
        "D15"
      ],
      "courseIds": [
        "micro-assessment-evidence-feedback-that-works"
      ]
    },
    {
      "id": "KN-TEACHER-POWER",
      "titleZh": "教師權力與倫理",
      "titleEn": "Teacher Power and Ethics",
      "primaryDisciplineId": "DISC-04",
      "referencedByDisciplineIds": [
        "DISC-04",
        "DISC-12",
        "DISC-15"
      ],
      "competencyDomainCodes": [
        "D15",
        "D10"
      ],
      "courseIds": []
    },
    {
      "id": "KN-VALUES-IN-CURRICULUM",
      "titleZh": "課程中的價值選擇",
      "titleEn": "Values in Curriculum",
      "primaryDisciplineId": "DISC-04",
      "referencedByDisciplineIds": [
        "DISC-04",
        "DISC-09",
        "DISC-11"
      ],
      "competencyDomainCodes": [
        "D05",
        "D13",
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-FORM-MEANING-USE",
      "titleZh": "形式—意義—使用",
      "titleEn": "Form, Meaning and Use",
      "primaryDisciplineId": "DISC-05",
      "referencedByDisciplineIds": [
        "DISC-05",
        "DISC-06",
        "DISC-08"
      ],
      "competencyDomainCodes": [
        "D01",
        "D08"
      ],
      "courseIds": [
        "micro-language-expertise-jazzing-up-grammar"
      ]
    },
    {
      "id": "KN-PHONOLOGY-CONTRAST",
      "titleZh": "音韻對比",
      "titleEn": "Phonological Contrast",
      "primaryDisciplineId": "DISC-05",
      "referencedByDisciplineIds": [
        "DISC-05",
        "DISC-08"
      ],
      "competencyDomainCodes": [
        "D01",
        "D08"
      ],
      "courseIds": [
        "micro-language-expertise-phonemic-chart-activities"
      ]
    },
    {
      "id": "KN-DISCOURSE-STRUCTURE",
      "titleZh": "語篇結構",
      "titleEn": "Discourse Structure",
      "primaryDisciplineId": "DISC-05",
      "referencedByDisciplineIds": [
        "DISC-05",
        "DISC-08",
        "DISC-09"
      ],
      "competencyDomainCodes": [
        "D01",
        "D08"
      ],
      "courseIds": [
        "micro-language-expertise-jazzing-up-grammar"
      ]
    },
    {
      "id": "KN-DECLARATIVE-PROCEDURAL",
      "titleZh": "陳述性與程序性知識",
      "titleEn": "Declarative and Procedural Knowledge",
      "primaryDisciplineId": "DISC-06",
      "referencedByDisciplineIds": [
        "DISC-06",
        "DISC-03",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D02",
        "D10"
      ],
      "courseIds": [
        "MOD-C01",
        "micro-language-expertise-jazzing-up-grammar",
        "micro-learner-context-cambridge-learning-and-learner"
      ]
    },
    {
      "id": "KN-COMPREHENSIBLE-INPUT",
      "titleZh": "可理解輸入",
      "titleEn": "Comprehensible Input",
      "primaryDisciplineId": "DISC-06",
      "referencedByDisciplineIds": [
        "DISC-06",
        "DISC-07",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D02",
        "D07"
      ],
      "courseIds": [
        "micro-learner-context-cambridge-learning-and-learner"
      ]
    },
    {
      "id": "KN-INTERLANGUAGE",
      "titleZh": "中介語發展",
      "titleEn": "Interlanguage Development",
      "primaryDisciplineId": "DISC-06",
      "referencedByDisciplineIds": [
        "DISC-06",
        "DISC-08",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D02",
        "D08",
        "D10"
      ],
      "courseIds": [
        "micro-learner-context-cambridge-learning-and-learner"
      ]
    },
    {
      "id": "KN-TASK-BASED-LEARNING",
      "titleZh": "任務型學習",
      "titleEn": "Task-Based Learning",
      "primaryDisciplineId": "DISC-07",
      "referencedByDisciplineIds": [
        "DISC-07",
        "DISC-10",
        "DISC-08"
      ],
      "competencyDomainCodes": [
        "D07",
        "D06"
      ],
      "courseIds": [
        "micro-classroom-interaction-collaborative-classroom"
      ]
    },
    {
      "id": "KN-SCAFFOLDING",
      "titleZh": "支架與漸進釋放",
      "titleEn": "Scaffolding and Gradual Release",
      "primaryDisciplineId": "DISC-07",
      "referencedByDisciplineIds": [
        "DISC-07",
        "DISC-10",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D06",
        "D07",
        "D12"
      ],
      "courseIds": [
        "MOD-C01",
        "micro-instructional-design-cast-udl-guidelines"
      ]
    },
    {
      "id": "KN-QUESTIONING",
      "titleZh": "提問與等待時間",
      "titleEn": "Questioning and Wait Time",
      "primaryDisciplineId": "DISC-07",
      "referencedByDisciplineIds": [
        "DISC-07",
        "DISC-13",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D07",
        "D11"
      ],
      "courseIds": [
        "micro-classroom-interaction-asking-questions"
      ]
    },
    {
      "id": "KN-PEDAGOGICAL-CONTENT-KNOWLEDGE",
      "titleZh": "學科教學知識",
      "titleEn": "Pedagogical Content Knowledge",
      "primaryDisciplineId": "DISC-08",
      "referencedByDisciplineIds": [
        "DISC-08",
        "DISC-05",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D08",
        "D01",
        "D06"
      ],
      "courseIds": []
    },
    {
      "id": "KN-ERROR-TREATMENT",
      "titleZh": "錯誤處理",
      "titleEn": "Error Treatment",
      "primaryDisciplineId": "DISC-08",
      "referencedByDisciplineIds": [
        "DISC-08",
        "DISC-06",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D08",
        "D10"
      ],
      "courseIds": [
        "micro-language-expertise-jazzing-up-grammar"
      ]
    },
    {
      "id": "KN-TEACHER-LANGUAGE",
      "titleZh": "教師課室語言",
      "titleEn": "Teacher Classroom Language",
      "primaryDisciplineId": "DISC-08",
      "referencedByDisciplineIds": [
        "DISC-08",
        "DISC-05",
        "DISC-13",
        "DISC-17"
      ],
      "competencyDomainCodes": [
        "D04",
        "D08"
      ],
      "courseIds": [
        "micro-language-expertise-phonemic-chart-activities"
      ]
    },
    {
      "id": "KN-BACKWARD-DESIGN",
      "titleZh": "逆向設計",
      "titleEn": "Backward Design",
      "primaryDisciplineId": "DISC-09",
      "referencedByDisciplineIds": [
        "DISC-09",
        "DISC-10",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D05",
        "D06",
        "D10"
      ],
      "courseIds": [
        "MOD-C01",
        "micro-instructional-design-ucsd-course-design"
      ]
    },
    {
      "id": "KN-CURRICULUM-ALIGNMENT",
      "titleZh": "課程對齊",
      "titleEn": "Curriculum Alignment",
      "primaryDisciplineId": "DISC-09",
      "referencedByDisciplineIds": [
        "DISC-09",
        "DISC-12",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D05",
        "D10"
      ],
      "courseIds": [
        "MOD-C01",
        "micro-instructional-design-ucsd-course-design"
      ]
    },
    {
      "id": "KN-LEARNING-PROGRESSION",
      "titleZh": "學習進程",
      "titleEn": "Learning Progression",
      "primaryDisciplineId": "DISC-09",
      "referencedByDisciplineIds": [
        "DISC-09",
        "DISC-06",
        "DISC-03"
      ],
      "competencyDomainCodes": [
        "D05",
        "D02"
      ],
      "courseIds": [
        "micro-instructional-design-ucsd-course-design"
      ]
    },
    {
      "id": "KN-TASK-DESIGN",
      "titleZh": "任務設計",
      "titleEn": "Task Design",
      "primaryDisciplineId": "DISC-10",
      "referencedByDisciplineIds": [
        "DISC-10",
        "DISC-07",
        "DISC-08"
      ],
      "competencyDomainCodes": [
        "D06",
        "D07"
      ],
      "courseIds": []
    },
    {
      "id": "KN-CHECKPOINTS",
      "titleZh": "學習檢查點",
      "titleEn": "Learning Checkpoints",
      "primaryDisciplineId": "DISC-10",
      "referencedByDisciplineIds": [
        "DISC-10",
        "DISC-12",
        "DISC-03"
      ],
      "competencyDomainCodes": [
        "D06",
        "D10"
      ],
      "courseIds": [
        "micro-assessment-evidence-cambridge-formative-assessment-kit"
      ]
    },
    {
      "id": "KN-LESSON-STRUCTURE",
      "titleZh": "課堂結構",
      "titleEn": "Lesson Structure",
      "primaryDisciplineId": "DISC-10",
      "referencedByDisciplineIds": [
        "DISC-10",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D06",
        "D11"
      ],
      "courseIds": []
    },
    {
      "id": "KN-MATERIALS-ADAPTATION",
      "titleZh": "教材改編",
      "titleEn": "Materials Adaptation",
      "primaryDisciplineId": "DISC-11",
      "referencedByDisciplineIds": [
        "DISC-11",
        "DISC-14",
        "DISC-09"
      ],
      "competencyDomainCodes": [
        "D09",
        "D12"
      ],
      "courseIds": [
        "micro-technology-ai-digcompedu-framework",
        "micro-technology-ai-unesco-teacher-framework"
      ]
    },
    {
      "id": "KN-AI-OUTPUT-AUDIT",
      "titleZh": "AI 輸出審核",
      "titleEn": "Auditing AI Output",
      "primaryDisciplineId": "DISC-11",
      "referencedByDisciplineIds": [
        "DISC-11",
        "DISC-15",
        "DISC-04"
      ],
      "competencyDomainCodes": [
        "D14",
        "D15"
      ],
      "courseIds": [
        "micro-technology-ai-unesco-teacher-framework"
      ]
    },
    {
      "id": "KN-ACCESSIBILITY",
      "titleZh": "可近性設計",
      "titleEn": "Accessibility by Design",
      "primaryDisciplineId": "DISC-11",
      "referencedByDisciplineIds": [
        "DISC-11",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D09",
        "D12",
        "D14"
      ],
      "courseIds": [
        "micro-instructional-design-cast-udl-guidelines",
        "micro-technology-ai-digcompedu-framework"
      ]
    },
    {
      "id": "KN-VALIDITY",
      "titleZh": "評量效度",
      "titleEn": "Assessment Validity",
      "primaryDisciplineId": "DISC-12",
      "referencedByDisciplineIds": [
        "DISC-12",
        "DISC-15",
        "DISC-09"
      ],
      "competencyDomainCodes": [
        "D10",
        "D05"
      ],
      "courseIds": [
        "micro-assessment-evidence-cambridge-formative-assessment-kit"
      ]
    },
    {
      "id": "KN-FORMATIVE-ASSESSMENT",
      "titleZh": "形成性評量",
      "titleEn": "Formative Assessment",
      "primaryDisciplineId": "DISC-12",
      "referencedByDisciplineIds": [
        "DISC-12",
        "DISC-03",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D10",
        "D03"
      ],
      "courseIds": [
        "micro-assessment-evidence-cambridge-formative-assessment-kit",
        "micro-assessment-evidence-feedback-that-works"
      ]
    },
    {
      "id": "KN-ACTIONABLE-FEEDBACK",
      "titleZh": "可行動回饋",
      "titleEn": "Actionable Feedback",
      "primaryDisciplineId": "DISC-12",
      "referencedByDisciplineIds": [
        "DISC-12",
        "DISC-08",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D10",
        "D08"
      ],
      "courseIds": [
        "micro-assessment-evidence-feedback-that-works"
      ]
    },
    {
      "id": "KN-PARTICIPATION-STRUCTURES",
      "titleZh": "參與結構",
      "titleEn": "Participation Structures",
      "primaryDisciplineId": "DISC-13",
      "referencedByDisciplineIds": [
        "DISC-13",
        "DISC-07",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D11",
        "D12"
      ],
      "courseIds": [
        "micro-classroom-interaction-collaborative-classroom"
      ]
    },
    {
      "id": "KN-CLASSROOM-ROUTINES",
      "titleZh": "課室常規",
      "titleEn": "Classroom Routines",
      "primaryDisciplineId": "DISC-13",
      "referencedByDisciplineIds": [
        "DISC-13",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D11",
        "D06"
      ],
      "courseIds": [
        "micro-classroom-interaction-collaborative-classroom"
      ]
    },
    {
      "id": "KN-BEHAVIOR-SUPPORT",
      "titleZh": "行為支持",
      "titleEn": "Positive Behaviour Support",
      "primaryDisciplineId": "DISC-13",
      "referencedByDisciplineIds": [
        "DISC-13",
        "DISC-02",
        "DISC-04"
      ],
      "competencyDomainCodes": [
        "D11",
        "D12"
      ],
      "courseIds": []
    },
    {
      "id": "KN-LEARNER-VARIABILITY",
      "titleZh": "學習者差異",
      "titleEn": "Learner Variability",
      "primaryDisciplineId": "DISC-14",
      "referencedByDisciplineIds": [
        "DISC-14",
        "DISC-02",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D12",
        "D03"
      ],
      "courseIds": [
        "micro-instructional-design-cast-udl-guidelines",
        "micro-learner-context-mixed-ability-needs-analysis"
      ]
    },
    {
      "id": "KN-UNIVERSAL-DESIGN",
      "titleZh": "通用學習設計",
      "titleEn": "Universal Design for Learning",
      "primaryDisciplineId": "DISC-14",
      "referencedByDisciplineIds": [
        "DISC-14",
        "DISC-11",
        "DISC-10"
      ],
      "competencyDomainCodes": [
        "D12",
        "D09",
        "D06"
      ],
      "courseIds": [
        "micro-instructional-design-cast-udl-guidelines",
        "micro-learner-context-mixed-ability-needs-analysis"
      ]
    },
    {
      "id": "KN-TIERED-SUPPORT",
      "titleZh": "分層支持",
      "titleEn": "Tiered Support",
      "primaryDisciplineId": "DISC-14",
      "referencedByDisciplineIds": [
        "DISC-14",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D12",
        "D10"
      ],
      "courseIds": [
        "micro-learner-context-mixed-ability-needs-analysis"
      ]
    },
    {
      "id": "KN-EVIDENCE-QUALITY",
      "titleZh": "證據品質",
      "titleEn": "Quality of Evidence",
      "primaryDisciplineId": "DISC-15",
      "referencedByDisciplineIds": [
        "DISC-15",
        "DISC-12",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D15",
        "D10"
      ],
      "courseIds": [
        "micro-assessment-evidence-cambridge-formative-assessment-kit",
        "micro-ethics-reflection-classroom-action-research"
      ]
    },
    {
      "id": "KN-CORRELATION-CAUSATION",
      "titleZh": "相關與因果",
      "titleEn": "Correlation and Causation",
      "primaryDisciplineId": "DISC-15",
      "referencedByDisciplineIds": [
        "DISC-15",
        "DISC-03"
      ],
      "competencyDomainCodes": [
        "D15",
        "D03"
      ],
      "courseIds": [
        "micro-ethics-reflection-classroom-action-research"
      ]
    },
    {
      "id": "KN-ACTION-RESEARCH",
      "titleZh": "行動研究",
      "titleEn": "Action Research",
      "primaryDisciplineId": "DISC-15",
      "referencedByDisciplineIds": [
        "DISC-15",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": [
        "micro-ethics-reflection-classroom-action-research"
      ]
    },
    {
      "id": "KN-REFLECTIVE-CYCLE",
      "titleZh": "反思循環",
      "titleEn": "Reflective Cycle",
      "primaryDisciplineId": "DISC-16",
      "referencedByDisciplineIds": [
        "DISC-16",
        "DISC-15"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": [
        "micro-ethics-reflection-classroom-action-research",
        "micro-ethics-reflection-taking-responsibility-pd"
      ]
    },
    {
      "id": "KN-PEER-FEEDBACK",
      "titleZh": "同儕回饋",
      "titleEn": "Peer Feedback",
      "primaryDisciplineId": "DISC-16",
      "referencedByDisciplineIds": [
        "DISC-16",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D15",
        "D11"
      ],
      "courseIds": []
    },
    {
      "id": "KN-GROWTH-PLAN",
      "titleZh": "專業成長計畫",
      "titleEn": "Professional Growth Plan",
      "primaryDisciplineId": "DISC-16",
      "referencedByDisciplineIds": [
        "DISC-16",
        "DISC-01"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": [
        "micro-ethics-reflection-taking-responsibility-pd"
      ]
    },
    {
      "id": "KN-CLASSROOM-LANGUAGE",
      "titleZh": "課堂語言",
      "titleEn": "Classroom Language",
      "primaryDisciplineId": "DISC-17",
      "referencedByDisciplineIds": [
        "DISC-17",
        "DISC-08",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D04",
        "D07"
      ],
      "courseIds": []
    },
    {
      "id": "KN-TEACHER-LANGUAGE-DEVELOPMENT",
      "titleZh": "教師語言能力發展",
      "titleEn": "Teacher Language Development",
      "primaryDisciplineId": "DISC-17",
      "referencedByDisciplineIds": [
        "DISC-17",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D04",
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-LANGUAGE-PROFICIENCY-SCALES",
      "titleZh": "語言能力量尺",
      "titleEn": "Language Proficiency Scales",
      "primaryDisciplineId": "DISC-17",
      "referencedByDisciplineIds": [
        "DISC-17",
        "DISC-18"
      ],
      "competencyDomainCodes": [
        "D04",
        "D10"
      ],
      "courseIds": []
    },
    {
      "id": "KN-DIGITAL-TOOL-CHOICE",
      "titleZh": "數位工具選擇",
      "titleEn": "Digital Tool Choice",
      "primaryDisciplineId": "DISC-19",
      "referencedByDisciplineIds": [
        "DISC-19",
        "DISC-11"
      ],
      "competencyDomainCodes": [
        "D14",
        "D09"
      ],
      "courseIds": [
        "micro-technology-ai-digcompedu-framework"
      ]
    },
    {
      "id": "KN-LEARNING-DATA-PRIVACY",
      "titleZh": "學習資料隱私",
      "titleEn": "Learning Data Privacy",
      "primaryDisciplineId": "DISC-19",
      "referencedByDisciplineIds": [
        "DISC-19",
        "DISC-20"
      ],
      "competencyDomainCodes": [
        "D14",
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-HUMAN-AI-BOUNDARY",
      "titleZh": "人機協作邊界",
      "titleEn": "Human-AI Collaboration Boundary",
      "primaryDisciplineId": "DISC-19",
      "referencedByDisciplineIds": [
        "DISC-19",
        "DISC-04",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D14",
        "D15"
      ],
      "courseIds": [
        "micro-technology-ai-unesco-teacher-framework"
      ]
    },
    {
      "id": "KN-STUDENT-RIGHTS",
      "titleZh": "學生權益",
      "titleEn": "Student Rights",
      "primaryDisciplineId": "DISC-20",
      "referencedByDisciplineIds": [
        "DISC-20",
        "DISC-04",
        "DISC-14"
      ],
      "competencyDomainCodes": [
        "D15",
        "D12"
      ],
      "courseIds": []
    },
    {
      "id": "KN-TEACHER-RIGHTS-DUTIES",
      "titleZh": "教師權利義務",
      "titleEn": "Teacher Rights and Duties",
      "primaryDisciplineId": "DISC-20",
      "referencedByDisciplineIds": [
        "DISC-20",
        "DISC-21"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-DUE-PROCESS",
      "titleZh": "正當程序",
      "titleEn": "Due Process",
      "primaryDisciplineId": "DISC-20",
      "referencedByDisciplineIds": [
        "DISC-20",
        "DISC-04"
      ],
      "competencyDomainCodes": [
        "D15",
        "D13"
      ],
      "courseIds": []
    },
    {
      "id": "KN-PARENT-COMMUNICATION",
      "titleZh": "親師溝通",
      "titleEn": "Parent-Teacher Communication",
      "primaryDisciplineId": "DISC-21",
      "referencedByDisciplineIds": [
        "DISC-21",
        "DISC-13"
      ],
      "competencyDomainCodes": [
        "D15",
        "D11"
      ],
      "courseIds": []
    },
    {
      "id": "KN-PROFESSIONAL-COMMUNITY",
      "titleZh": "專業學習社群",
      "titleEn": "Professional Learning Community",
      "primaryDisciplineId": "DISC-21",
      "referencedByDisciplineIds": [
        "DISC-21",
        "DISC-16",
        "DISC-15"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-TEACHER-WELLBEING",
      "titleZh": "教師福祉",
      "titleEn": "Teacher Wellbeing",
      "primaryDisciplineId": "DISC-21",
      "referencedByDisciplineIds": [
        "DISC-21",
        "DISC-16"
      ],
      "competencyDomainCodes": [
        "D15"
      ],
      "courseIds": []
    },
    {
      "id": "KN-LANGUAGE-TEST-CONSTRUCT",
      "titleZh": "語言測驗構念",
      "titleEn": "Language Test Construct",
      "primaryDisciplineId": "DISC-18",
      "referencedByDisciplineIds": [
        "DISC-18",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D10",
        "D01"
      ],
      "courseIds": []
    },
    {
      "id": "KN-WASHBACK",
      "titleZh": "測驗反撥效應",
      "titleEn": "Washback",
      "primaryDisciplineId": "DISC-18",
      "referencedByDisciplineIds": [
        "DISC-18",
        "DISC-12",
        "DISC-07"
      ],
      "competencyDomainCodes": [
        "D10",
        "D07"
      ],
      "courseIds": []
    },
    {
      "id": "KN-SCORING-CONSISTENCY",
      "titleZh": "評分一致性",
      "titleEn": "Scoring Consistency",
      "primaryDisciplineId": "DISC-18",
      "referencedByDisciplineIds": [
        "DISC-18",
        "DISC-12"
      ],
      "competencyDomainCodes": [
        "D10"
      ],
      "courseIds": []
    }
  ]
};


// Pathway hook: competency -> nodes -> courses. Future pending micro-modules stay
// review-only; callers must apply the micro-module approval gate before
// recommending any courseId returned here.
export function nodesForCompetency(code) {
  return KNOWLEDGE_GRAPH.nodes.filter((n) => n.competencyDomainCodes.includes(code));
}
export function courseIdsForCompetency(code) {
  return [...new Set(nodesForCompetency(code).flatMap((n) => n.courseIds))];
}
