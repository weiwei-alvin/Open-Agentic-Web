// RS-001 fifteen-domain framework summary shared by page state and validation.
// Full public framework: competency-framework.json (original OEW descriptors).
export const FRAMEWORK_SUMMARY = {
  "id": "oew-language-teacher-competency-framework",
  "version": "0.2.0",
  "definitionOfGoodTeacher": "A good teacher is not defined by the highest degree, the most certificates, or charisma. A good teacher understands learners in context, sets worthwhile goals, designs effective learning experiences, gathers and interprets evidence, adjusts teaching, and keeps reflecting while protecting learner dignity, equity, and autonomy.",
  "stages": [
    {
      "id": "foundation",
      "code": "L1",
      "order": 1,
      "name": "基礎",
      "nameEn": "Foundation",
      "description": "能理解、辨識與解釋專業概念。"
    },
    {
      "id": "application",
      "code": "L2",
      "order": 2,
      "name": "應用",
      "nameEn": "Application",
      "description": "能在熟悉情境中適切運用。"
    },
    {
      "id": "integration",
      "code": "L3",
      "order": 3,
      "name": "整合",
      "nameEn": "Integration",
      "description": "能在複雜情境中自主整合知識並調整決策。"
    },
    {
      "id": "innovation",
      "code": "L4",
      "order": 4,
      "name": "創新",
      "nameEn": "Innovation",
      "description": "能批判性檢驗、改進及發展專業實踐。"
    }
  ],
  "domains": [
    {
      "id": "d01-linguistic-knowledge",
      "code": "D01",
      "name": "語言學知識",
      "nameEn": "Linguistic Knowledge",
      "coreQuestion": "我是否理解所教語言的形式、意義與使用？",
      "competencies": [
        {
          "id": "d01-linguistic-knowledge.grammar",
          "name": "文法",
          "nameEn": "Grammar"
        },
        {
          "id": "d01-linguistic-knowledge.phonology",
          "name": "語音",
          "nameEn": "Phonology"
        },
        {
          "id": "d01-linguistic-knowledge.discourse",
          "name": "篇章與語用",
          "nameEn": "Discourse and pragmatics"
        }
      ]
    },
    {
      "id": "d02-second-language-acquisition",
      "code": "D02",
      "name": "第二語言習得",
      "nameEn": "Second Language Acquisition",
      "coreQuestion": "學習者如何從理解走向自主運用？",
      "competencies": [
        {
          "id": "d02-second-language-acquisition.declarative-procedural-knowledge",
          "name": "陳述性與程序性知識",
          "nameEn": "Declarative and procedural knowledge"
        },
        {
          "id": "d02-second-language-acquisition.input-interaction-output",
          "name": "輸入、互動與產出",
          "nameEn": "Input, interaction, and output"
        },
        {
          "id": "d02-second-language-acquisition.learner-development",
          "name": "學習者發展",
          "nameEn": "Learner development"
        }
      ]
    },
    {
      "id": "d03-learning-sciences",
      "code": "D03",
      "name": "教育心理與學習科學",
      "nameEn": "Learning Sciences",
      "coreQuestion": "哪些學習條件支持持久學習？",
      "competencies": [
        {
          "id": "d03-learning-sciences.motivation-affect",
          "name": "動機與情意",
          "nameEn": "Motivation and affect"
        },
        {
          "id": "d03-learning-sciences.cognitive-load",
          "name": "認知負荷",
          "nameEn": "Cognitive load"
        },
        {
          "id": "d03-learning-sciences.memory-retrieval",
          "name": "記憶與提取練習",
          "nameEn": "Memory and retrieval practice"
        }
      ]
    },
    {
      "id": "d04-teacher-language-proficiency",
      "code": "D04",
      "name": "教師語言能力",
      "nameEn": "Teacher Language Proficiency",
      "coreQuestion": "我能否準確、適切地使用教學語言？",
      "competencies": [
        {
          "id": "d04-teacher-language-proficiency.target-language-proficiency",
          "name": "目標語言能力",
          "nameEn": "Target-language proficiency"
        },
        {
          "id": "d04-teacher-language-proficiency.classroom-language",
          "name": "課堂語言",
          "nameEn": "Classroom language"
        },
        {
          "id": "d04-teacher-language-proficiency.academic-language",
          "name": "學術語言",
          "nameEn": "Academic language"
        }
      ]
    },
    {
      "id": "d05-curriculum-design",
      "code": "D05",
      "name": "課程設計",
      "nameEn": "Curriculum Design",
      "coreQuestion": "課程目標、證據與活動是否對齊？",
      "competencies": [
        {
          "id": "d05-curriculum-design.curriculum-alignment",
          "name": "課程對齊",
          "nameEn": "Curriculum alignment"
        },
        {
          "id": "d05-curriculum-design.backward-design",
          "name": "逆向設計",
          "nameEn": "Backward design"
        },
        {
          "id": "d05-curriculum-design.sequencing",
          "name": "課程排序",
          "nameEn": "Sequencing"
        }
      ]
    },
    {
      "id": "d06-instructional-design",
      "code": "D06",
      "name": "教學設計",
      "nameEn": "Instructional Design",
      "coreQuestion": "一堂課如何形成可走的學習路徑？",
      "competencies": [
        {
          "id": "d06-instructional-design.task-design",
          "name": "任務設計",
          "nameEn": "Task design"
        },
        {
          "id": "d06-instructional-design.scaffolding",
          "name": "支架",
          "nameEn": "Scaffolding"
        },
        {
          "id": "d06-instructional-design.lesson-structure",
          "name": "課堂結構",
          "nameEn": "Lesson structure"
        }
      ]
    },
    {
      "id": "d07-language-teaching-methodology",
      "code": "D07",
      "name": "語言教學法",
      "nameEn": "Language Teaching Methodology",
      "coreQuestion": "我如何選擇適切的教學方法？",
      "competencies": [
        {
          "id": "d07-language-teaching-methodology.practice-design",
          "name": "練習設計",
          "nameEn": "Practice design"
        },
        {
          "id": "d07-language-teaching-methodology.questioning",
          "name": "提問",
          "nameEn": "Questioning"
        },
        {
          "id": "d07-language-teaching-methodology.explanation-modeling",
          "name": "說明與示範",
          "nameEn": "Explanation and modelling"
        }
      ]
    },
    {
      "id": "d08-language-skills-pedagogy",
      "code": "D08",
      "name": "語言技能教學",
      "nameEn": "Language Skills Pedagogy",
      "coreQuestion": "各語言技能需要什麼教學支持？",
      "competencies": [
        {
          "id": "d08-language-skills-pedagogy.writing-pedagogy",
          "name": "寫作教學",
          "nameEn": "Writing pedagogy"
        },
        {
          "id": "d08-language-skills-pedagogy.speaking-pedagogy",
          "name": "口說教學",
          "nameEn": "Speaking pedagogy"
        },
        {
          "id": "d08-language-skills-pedagogy.pronunciation-pedagogy",
          "name": "發音教學",
          "nameEn": "Pronunciation pedagogy"
        }
      ]
    },
    {
      "id": "d09-materials-and-resources",
      "code": "D09",
      "name": "教材設計與資源運用",
      "nameEn": "Materials and Resources",
      "coreQuestion": "教材是否支持目標與學習者？",
      "competencies": [
        {
          "id": "d09-materials-and-resources.materials-selection",
          "name": "教材選擇",
          "nameEn": "Materials selection"
        },
        {
          "id": "d09-materials-and-resources.materials-adaptation",
          "name": "教材改編",
          "nameEn": "Materials adaptation"
        },
        {
          "id": "d09-materials-and-resources.resource-evaluation",
          "name": "資源評估",
          "nameEn": "Resource evaluation"
        }
      ]
    },
    {
      "id": "d10-assessment-and-feedback",
      "code": "D10",
      "name": "評量與回饋",
      "nameEn": "Assessment and Feedback",
      "coreQuestion": "我如何知道學生學會並決定下一步？",
      "competencies": [
        {
          "id": "d10-assessment-and-feedback.assessment-alignment",
          "name": "評量對齊",
          "nameEn": "Assessment alignment"
        },
        {
          "id": "d10-assessment-and-feedback.formative-assessment",
          "name": "形成性評量",
          "nameEn": "Formative assessment"
        },
        {
          "id": "d10-assessment-and-feedback.feedback",
          "name": "有效回饋",
          "nameEn": "Feedback"
        }
      ]
    },
    {
      "id": "d11-classroom-management",
      "code": "D11",
      "name": "課堂管理",
      "nameEn": "Classroom Management",
      "coreQuestion": "課堂條件是否支持參與與學習？",
      "competencies": [
        {
          "id": "d11-classroom-management.classroom-management",
          "name": "班級經營",
          "nameEn": "Classroom management"
        },
        {
          "id": "d11-classroom-management.participation-structures",
          "name": "參與結構",
          "nameEn": "Participation structures"
        },
        {
          "id": "d11-classroom-management.pacing",
          "name": "節奏與時間",
          "nameEn": "Pacing"
        }
      ]
    },
    {
      "id": "d12-differentiation-and-inclusion",
      "code": "D12",
      "name": "差異化與融合教育",
      "nameEn": "Differentiation and Inclusion",
      "coreQuestion": "不同學習者如何都能進入任務？",
      "competencies": [
        {
          "id": "d12-differentiation-and-inclusion.learner-variability",
          "name": "學習者差異",
          "nameEn": "Learner variability"
        },
        {
          "id": "d12-differentiation-and-inclusion.differentiation",
          "name": "差異化",
          "nameEn": "Differentiation"
        },
        {
          "id": "d12-differentiation-and-inclusion.inclusion",
          "name": "融合與無障礙",
          "nameEn": "Inclusion and accessibility"
        }
      ]
    },
    {
      "id": "d13-intercultural-and-multilingual-education",
      "code": "D13",
      "name": "跨文化與多語教育",
      "nameEn": "Intercultural and Multilingual Education",
      "coreQuestion": "語言與文化如何被尊重地連結？",
      "competencies": [
        {
          "id": "d13-intercultural-and-multilingual-education.intercultural-communication",
          "name": "跨文化溝通",
          "nameEn": "Intercultural communication"
        },
        {
          "id": "d13-intercultural-and-multilingual-education.multilingual-resources",
          "name": "多語資源",
          "nameEn": "Multilingual resources"
        },
        {
          "id": "d13-intercultural-and-multilingual-education.sociocultural-context",
          "name": "社會文化脈絡",
          "nameEn": "Sociocultural context"
        }
      ]
    },
    {
      "id": "d14-digital-and-ai-pedagogy",
      "code": "D14",
      "name": "數位科技與 AI 教學",
      "nameEn": "Digital and AI Pedagogy",
      "coreQuestion": "科技與 AI 如何負責任地擴大學習？",
      "competencies": [
        {
          "id": "d14-digital-and-ai-pedagogy.ai-output-evaluation",
          "name": "AI 輸出判讀",
          "nameEn": "AI output evaluation"
        },
        {
          "id": "d14-digital-and-ai-pedagogy.digital-resources",
          "name": "數位資源",
          "nameEn": "Digital resources"
        },
        {
          "id": "d14-digital-and-ai-pedagogy.privacy-safety",
          "name": "隱私與安全",
          "nameEn": "Privacy and safety"
        }
      ]
    },
    {
      "id": "d15-professional-development",
      "code": "D15",
      "name": "教師專業發展",
      "nameEn": "Professional Development",
      "coreQuestion": "我如何持續成為更好的老師？",
      "competencies": [
        {
          "id": "d15-professional-development.reflection",
          "name": "反思",
          "nameEn": "Reflection"
        },
        {
          "id": "d15-professional-development.teacher-inquiry",
          "name": "教學探究",
          "nameEn": "Teacher inquiry"
        },
        {
          "id": "d15-professional-development.professional-growth",
          "name": "持續專業成長",
          "nameEn": "Professional growth"
        }
      ]
    }
  ]
};

export const COMPETENCY_IDS = FRAMEWORK_SUMMARY.domains.flatMap((domain) => domain.competencies.map((competency) => competency.id));
