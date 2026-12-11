// System 03 Instructional System summary. Canonical data: instructional-system.json.
export const INSTRUCTIONAL_SYSTEM = {
  "id": "oew-instructional-system",
  "schemaVersion": "1.0.0",
  "version": "0.1.0",
  "status": "draft-pending-creator-review",
  "system": "System 03",
  "titleZh": "教學設計系統",
  "titleEn": "Instructional System",
  "question": "我們怎麼教？",
  "doctrine": {
    "modelWhatWeTeach": "OEW 教授逆向課程設計、主動學習、認知負荷與形成性評量，因此平台本身的課程設計就是教育理念的實踐案例；不能只提供大量文章、影片與選擇題。",
    "designOrder": [
      "define-competency",
      "design-assessment-evidence",
      "select-materials-and-activities"
    ],
    "neverFirst": "不得先蒐集教材，再決定老師要學什麼；先定義專業能力，再設計評量，最後選擇教材及學習活動。",
    "appliesTo": "所有 L4 課程（含微模組與 pilot module）原則上採用逆向課程設計。"
  },
  "courseDesignStandard": {
    "level": "L4 Course",
    "stages": [
      {
        "stage": 1,
        "id": "desired-results",
        "titleEn": "Desired Results",
        "titleZh": "預期成果",
        "coreQuestion": "教師完成課程後，應能獨立做到什麼？",
        "requiredFields": [
          {
            "field": "independentPerformance",
            "zh": "獨立表現",
            "rule": "以可觀察行為描述教師在真實教學場域獨立完成的表現，含條件與判準；不得只寫主題或理解。"
          },
          {
            "field": "competencyIds",
            "zh": "專業能力",
            "rule": "對應 D01–D15 能力架構的具體 competency IDs，能力架構為系統核心。"
          },
          {
            "field": "transferGoals",
            "zh": "遷移目標",
            "rule": "說明能力如何遷移到新班級、新教材或新議題，而非只在練習情境成立。"
          },
          {
            "field": "enduringUnderstandings",
            "zh": "持久理解",
            "rule": "1–3 條可遷移的大概念，以完整命題書寫，不是名詞清單。"
          },
          {
            "field": "essentialQuestions",
            "zh": "核心問題",
            "rule": "開放、可爭辯、能驅動探究的問題；不是有單一正確答案的檢查題。"
          },
          {
            "field": "knowledgeAndSkills",
            "zh": "必要知識與技能",
            "rule": "達成獨立表現所需的 L6 知識節點與技能，引用知識圖譜節點 ID，不重複建置。"
          }
        ]
      },
      {
        "stage": 2,
        "id": "assessment-evidence",
        "titleEn": "Assessment Evidence",
        "titleZh": "評量證據",
        "coreQuestion": "什麼證據能證明教師真正具備該能力？",
        "requiredFields": [
          {
            "field": "performanceTask",
            "zh": "表現任務",
            "rule": "在真實或高仿真教學情境中完成，產出可檢視的成果；選擇題只能作輔助證據。"
          },
          {
            "field": "authenticTeachingOutcome",
            "zh": "真實教學成果",
            "rule": "一堂課內可完成、準備 ≤15 分鐘、只改一項主要變因、只收去識別化彙總證據。"
          },
          {
            "field": "rubric",
            "zh": "評量規準",
            "rule": "維度化、描述可觀察層級；只作形成性回饋，不排名、不認證、不產生單一教師總分。"
          },
          {
            "field": "caseAnalysis",
            "zh": "案例分析",
            "rule": "以去識別化案例檢驗判斷品質，含支持/反對證據與缺少資訊。"
          },
          {
            "field": "independentApplication",
            "zh": "獨立應用",
            "rule": "無鷹架的平行任務，檢驗遷移；預先定義 keep/adjust/stop 與成功證據。"
          }
        ]
      },
      {
        "stage": 3,
        "id": "learning-plan",
        "titleEn": "Learning Plan",
        "titleZh": "學習計畫",
        "coreQuestion": "我們應如何安排學習經驗，使教師達成目標？",
        "requiredFields": [
          {
            "field": "diagnosticEntry",
            "zh": "診斷入口",
            "rule": "先診斷先備知識與能力缺口，決定進入點；不假設所有教師同起點。"
          },
          {
            "field": "literature",
            "zh": "文獻研讀",
            "rule": "核心文獻服務於 Stage 1/2 已定義的能力與證據；外部連結僅作參考來源。"
          },
          {
            "field": "modeling",
            "zh": "示範",
            "rule": "提供專家思考過程的示範（worked example/think-aloud），不只給成品。"
          },
          {
            "field": "scaffolding",
            "zh": "鷹架",
            "rule": "鷹架可移除且有淡出計畫；記錄何時撤除、撤除後如何檢驗。"
          },
          {
            "field": "practice",
            "zh": "練習",
            "rule": "引導式練習到獨立練習的漸進序列，主動產出而非被動接收。"
          },
          {
            "field": "feedback",
            "zh": "回饋",
            "rule": "形成性回饋指出下一步可行動的修正，並安排立即修訂機會。"
          },
          {
            "field": "reflection",
            "zh": "反思",
            "rule": "以證據比較基線與第二次證據，列干擾因素，決定 keep/adjust/stop。"
          },
          {
            "field": "transferActivity",
            "zh": "遷移活動",
            "rule": "在新情境獨立應用並分享經驗，朝知識貢獻者移動。"
          }
        ]
      }
    ]
  },
  "qualityGates": [
    {
      "id": "G1-competency-first",
      "rule": "Stage 1 先於教材存在：課程檔案的設計紀錄顯示能力與獨立表現先定義，教材後選。",
      "pass": "independentPerformance 與 competencyIds 非空且可觀察。"
    },
    {
      "id": "G2-evidence-before-activities",
      "rule": "Stage 2 證據在 Stage 3 活動之前定義。",
      "pass": "performanceTask、rubric、independentApplication 皆存在且對齊 Stage 1。"
    },
    {
      "id": "G3-authentic-performance",
      "rule": "至少一項真實教學表現任務。",
      "pass": "authenticTeachingOutcome 符合一堂課、準備 ≤15 分鐘、單一變因、去識別化。"
    },
    {
      "id": "G4-active-production",
      "rule": "學習者主動產出佔學習時間主體。",
      "pass": "guided/independent practice 與 authentic task 皆要求產出，非只閱讀/觀看/作答選擇題。"
    },
    {
      "id": "G5-scaffold-fade",
      "rule": "鷹架有淡出與獨立檢驗。",
      "pass": "scaffolding 含移除條件，independentApplication 無鷹架。"
    },
    {
      "id": "G6-formative-loop",
      "rule": "形成性評量形成閉環。",
      "pass": "feedback 後有修訂機會，reflection 以第二次證據決定 keep/adjust/stop。"
    },
    {
      "id": "G7-no-ranking",
      "rule": "評量不排名。",
      "pass": "rubric 明示形成性、維度化，無單一總分/認證/績效用途。"
    },
    {
      "id": "G8-licensing",
      "rule": "內容原創、引用可追溯。",
      "pass": "外部資源 reference-only，未授權 descriptor 不進公開內容。"
    }
  ],
  "antiPatterns": [
    {
      "id": "content-first",
      "zh": "內容優先",
      "description": "先蒐集文章/影片再決定學習目標；教材清單冒充課程設計。",
      "remedy": "回到 Stage 1 定義獨立表現與能力，再選材。"
    },
    {
      "id": "quiz-only",
      "zh": "只有選擇題",
      "description": "以選擇題正確率作為能力證據，測到辨識而非獨立應用。",
      "remedy": "加入表現任務與平行遷移任務，選擇題降為輔助證據。"
    },
    {
      "id": "video-dump",
      "zh": "影片傾倒",
      "description": "大量影片/文章堆疊，無示範思考、練習、回饋與修訂。",
      "remedy": "每段輸入後安排產出、回饋與修訂，控制認知負荷。"
    },
    {
      "id": "scaffold-forever",
      "zh": "鷹架不撤",
      "description": "支架永久存在，無法證明獨立能力。",
      "remedy": "寫明淡出條件與無鷹架檢驗。"
    },
    {
      "id": "evidence-theatre",
      "zh": "證據表演",
      "description": "收集數字但不改變下一步教學決策。",
      "remedy": "預先定義證據如何觸發 keep/adjust/stop。"
    }
  ],
  "designRules": {
    "cognitiveLoad": [
      "一次只引入一個新概念群，範例先於問題解決（worked example effect）。",
      "去除裝飾性資訊與重複說明（split-attention/redundancy）。",
      "練習由引導到獨立漸進，難度隨鷹架淡出上升。",
      "微模組 20–40 分鐘、一堂課實驗準備 ≤15 分鐘，控制外在負荷。"
    ],
    "activeLearning": [
      "每個輸入段落後都有產出：解釋、設計、判斷或修訂。",
      "案例分析要求提出可推翻假設與缺少資訊，而非選出標準答案。",
      "教師以自己的真實課堂為練習場域，證據去識別化。"
    ],
    "formativeAssessment": [
      "證據在教學前預先定義，含基線與平行任務。",
      "回饋維度化、可行動、附立即修訂機會。",
      "第二次證據與基線同法比較，列干擾因素，不宣稱單次因果。",
      "短板與進步可見，但不排名、不認證。"
    ]
  },
  "learningCycleMapping": [
    {
      "cycleStage": "Diagnose",
      "designStage": "Stage 1/3",
      "note": "診斷先備與缺口，決定進入點與優先能力。"
    },
    {
      "cycleStage": "Explore",
      "designStage": "Stage 3",
      "note": "探究問題、閱讀核心文獻（reference-only）。"
    },
    {
      "cycleStage": "Understand",
      "designStage": "Stage 1/3",
      "note": "建立概念架構，連結持久理解與核心問題。"
    },
    {
      "cycleStage": "Practice",
      "designStage": "Stage 3",
      "note": "案例分析與引導式練習，鷹架漸退。"
    },
    {
      "cycleStage": "Apply",
      "designStage": "Stage 2",
      "note": "真實教學表現任務，單一變因。"
    },
    {
      "cycleStage": "Assess",
      "designStage": "Stage 2",
      "note": "以 rubric 與預定證據檢視能力。"
    },
    {
      "cycleStage": "Reflect",
      "designStage": "Stage 2/3",
      "note": "比較證據，keep/adjust/stop。"
    },
    {
      "cycleStage": "Share",
      "designStage": "Stage 3",
      "note": "分享經驗與教材，成為知識貢獻者。"
    }
  ],
  "unitComponentStandard": {
    "principle": "Standardized learning unit components; order and weight are adjustable by content, but absence must be explicit, not silent.",
    "components": [
      {
        "id": "learning-outcomes",
        "titleEn": "Learning Outcomes",
        "titleZh": "學習成果",
        "canonicalField": "learningOutcomes"
      },
      {
        "id": "essential-questions",
        "titleEn": "Essential Questions",
        "titleZh": "核心問題",
        "canonicalField": "essentialQuestion(s)"
      },
      {
        "id": "prior-knowledge-check",
        "titleEn": "Prior Knowledge Check",
        "titleZh": "先備知識檢核",
        "canonicalField": "priorKnowledgeCheck"
      },
      {
        "id": "conceptual-overview",
        "titleEn": "Conceptual Overview",
        "titleZh": "概念概覽",
        "canonicalField": "coreConcepts/keyConcepts"
      },
      {
        "id": "core-readings",
        "titleEn": "Core Readings",
        "titleZh": "核心閱讀",
        "canonicalField": "references (reference-only)"
      },
      {
        "id": "explicit-explanation",
        "titleEn": "Explicit Explanation",
        "titleZh": "明確講解",
        "canonicalField": "coreConcepts explanations / theory"
      },
      {
        "id": "worked-examples",
        "titleEn": "Worked Examples",
        "titleZh": "示範範例",
        "canonicalField": "workedExample"
      },
      {
        "id": "case-studies",
        "titleEn": "Case Studies",
        "titleZh": "案例研究",
        "canonicalField": "teachingCase"
      },
      {
        "id": "guided-practice",
        "titleEn": "Guided Practice",
        "titleZh": "引導式練習",
        "canonicalField": "guidedPractice"
      },
      {
        "id": "independent-practice",
        "titleEn": "Independent Practice",
        "titleZh": "獨立練習",
        "canonicalField": "independentPractice"
      },
      {
        "id": "retrieval-practice",
        "titleEn": "Retrieval Practice",
        "titleZh": "提取練習",
        "canonicalField": "retrievalPractice"
      },
      {
        "id": "performance-task",
        "titleEn": "Performance Task",
        "titleZh": "表現任務",
        "canonicalField": "authenticTask / authenticTeachingTask"
      },
      {
        "id": "feedback",
        "titleEn": "Feedback",
        "titleZh": "回饋",
        "canonicalField": "rubric + feedbackLoop"
      },
      {
        "id": "reflection",
        "titleEn": "Reflection",
        "titleZh": "反思",
        "canonicalField": "reflectionQuestions"
      },
      {
        "id": "transfer-task",
        "titleEn": "Transfer Task",
        "titleZh": "遷移任務",
        "canonicalField": "transferTask"
      },
      {
        "id": "references",
        "titleEn": "References",
        "titleZh": "參考來源",
        "canonicalField": "references"
      }
    ]
  },
  "knowledgePresentationLevels": [
    {
      "id": "L1-quick-understanding",
      "titleEn": "Quick Understanding",
      "titleZh": "快速理解",
      "contains": "Core concept, concise explanation, knowledge card.",
      "rule": "Orients the teacher; cannot replace full learning."
    },
    {
      "id": "L2-conceptual-learning",
      "titleEn": "Conceptual Learning",
      "titleZh": "概念學習",
      "contains": "Full theory, relations, cases, comparisons.",
      "rule": "Default entry level for courses."
    },
    {
      "id": "L3-professional-application",
      "titleEn": "Professional Application",
      "titleZh": "專業應用",
      "contains": "Tools, practice, design decisions, assessment.",
      "rule": "Evidence comes from real teaching, not reading alone."
    },
    {
      "id": "L4-academic-inquiry",
      "titleEn": "Academic Inquiry",
      "titleZh": "學術探究",
      "contains": "Primary literature, evidence, controversies, limits.",
      "rule": "Extension for inquiry; never an entry threshold."
    }
  ],
  "licensing": "本標準為 OEW 原創文件；逆向設計僅作方法引用（Wiggins & McTighe 書目引用），未複製原文。",
  "dataUrl": "instructional-system.json",
  "auditSummary": {
    "date": "2026-12-11",
    "scope": "14 micro-modules + Backward Design pilot (MOD-C01), after System 03 repair pass",
    "method": "Field-presence and structure check after repair; not a human content-quality review. Partial components are marked explicitly.",
    "courses": [
      {
        "id": "micro-learner-context-mixed-ability-needs-analysis",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-learner-context-cambridge-learning-and-learner",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-language-expertise-jazzing-up-grammar",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-language-expertise-phonemic-chart-activities",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-instructional-design-ucsd-course-design",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-instructional-design-cast-udl-guidelines",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-classroom-interaction-asking-questions",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-classroom-interaction-collaborative-classroom",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-assessment-evidence-cambridge-formative-assessment-kit",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-assessment-evidence-feedback-that-works",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-technology-ai-unesco-teacher-framework",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-technology-ai-digcompedu-framework",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-ethics-reflection-taking-responsibility-pd",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "micro-ethics-reflection-classroom-action-research",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      },
      {
        "id": "MOD-C01",
        "stage1": "substantial",
        "stage2": "substantial",
        "stage3": "substantial",
        "gaps": [
          "Pending human approval; not yet recommendable",
          "Worked example is lightweight and needs creator expansion",
          "Core readings are reference-only; L4 primary-literature inquiry not yet curated",
          "Partial components: core-readings, worked-examples"
        ]
      }
    ]
  }
};
