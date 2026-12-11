import { GUIDED_DEMO } from "./guided-demo.js";
import {
  createDiagnosisFailureState,
  createLiveDiagnosisState,
  sanitizeDiagnosisArtifacts,
  validateDiagnosisOutput,
} from "./diagnosis-validation.js";
import { createGrowthCyclePersistence, sanitizeGrowthCycle } from "./persistence.js";
import {
  createLearningPath as createApprovedLearningPath,
  recommendResources,
  validateResourceLibrary,
} from "./resource-library.js";

const FRAMEWORK_SUMMARY = {
  id: "oew-language-teacher-competency-framework",
  version: "0.1.0",
  definitionOfGoodTeacher:
    "A good teacher is not defined by the highest degree, the most certificates, or charisma. A good teacher understands learners in context, sets worthwhile goals, designs effective learning experiences, gathers and interprets evidence, adjusts teaching, and keeps reflecting while protecting learner dignity, equity, and autonomy.",
  domains: [
    {
      "id": "learner-context",
      "name": "學習者與脈絡理解",
      "coreQuestion": "我的學生是誰？他們如何學習語言？",
      "competencies": [
        {
          "id": "learner-context.language-acquisition",
          "name": "語言習得"
        },
        {
          "id": "learner-context.needs-analysis",
          "name": "學習者需求分析"
        },
        {
          "id": "learner-context.motivation-affect",
          "name": "動機與情意因素"
        },
        {
          "id": "learner-context.learner-differences",
          "name": "年齡與程度差異"
        },
        {
          "id": "learner-context.sociocultural-context",
          "name": "文化與社會脈絡"
        },
        {
          "id": "learner-context.inclusion-needs",
          "name": "學習障礙與包容需求"
        }
      ]
    },
    {
      "id": "language-expertise",
      "name": "語言專業",
      "coreQuestion": "我是否真正理解自己所教的語言？",
      "competencies": [
        {
          "id": "language-expertise.target-language-proficiency",
          "name": "目標語言能力"
        },
        {
          "id": "language-expertise.phonology",
          "name": "語音"
        },
        {
          "id": "language-expertise.vocabulary",
          "name": "詞彙"
        },
        {
          "id": "language-expertise.grammar",
          "name": "文法"
        },
        {
          "id": "language-expertise.discourse",
          "name": "篇章"
        },
        {
          "id": "language-expertise.pragmatics",
          "name": "語用"
        },
        {
          "id": "language-expertise.culture",
          "name": "文化意涵"
        },
        {
          "id": "language-expertise.contrastive-analysis",
          "name": "母語與目標語對比"
        },
        {
          "id": "language-expertise.error-analysis",
          "name": "錯誤分析"
        }
      ]
    },
    {
      "id": "instructional-design",
      "name": "課程與教學設計",
      "coreQuestion": "學生要到哪裡？我如何設計路徑？",
      "competencies": [
        {
          "id": "instructional-design.learning-objectives",
          "name": "學習目標"
        },
        {
          "id": "instructional-design.backward-design",
          "name": "逆向設計"
        },
        {
          "id": "instructional-design.sequencing",
          "name": "課程與單元排序"
        },
        {
          "id": "instructional-design.materials",
          "name": "教材選擇與改編"
        },
        {
          "id": "instructional-design.task-design",
          "name": "任務設計"
        },
        {
          "id": "instructional-design.scaffolding",
          "name": "支架"
        },
        {
          "id": "instructional-design.differentiation-design",
          "name": "差異化設計"
        }
      ]
    },
    {
      "id": "classroom-interaction",
      "name": "課堂實施與互動",
      "coreQuestion": "我如何讓學習在課堂中真正發生？",
      "competencies": [
        {
          "id": "classroom-interaction.explanation-modeling",
          "name": "教學說明與示範"
        },
        {
          "id": "classroom-interaction.questioning",
          "name": "提問"
        },
        {
          "id": "classroom-interaction.wait-time",
          "name": "等待時間"
        },
        {
          "id": "classroom-interaction.participation-structures",
          "name": "參與結構"
        },
        {
          "id": "classroom-interaction.classroom-management",
          "name": "班級經營"
        },
        {
          "id": "classroom-interaction.pacing",
          "name": "節奏與時間管理"
        },
        {
          "id": "classroom-interaction.responsive-teaching",
          "name": "即時調整"
        },
        {
          "id": "classroom-interaction.inclusive-interaction",
          "name": "包容與差異化互動"
        }
      ]
    },
    {
      "id": "assessment-evidence",
      "name": "評量、回饋與證據",
      "coreQuestion": "我如何知道學生學會了？下一步怎麼調整？",
      "competencies": [
        {
          "id": "assessment-evidence.assessment-literacy",
          "name": "評量素養"
        },
        {
          "id": "assessment-evidence.formative-assessment",
          "name": "形成性評量"
        },
        {
          "id": "assessment-evidence.summative-assessment",
          "name": "總結性評量"
        },
        {
          "id": "assessment-evidence.rubrics",
          "name": "評分規準"
        },
        {
          "id": "assessment-evidence.feedback",
          "name": "有效回饋"
        },
        {
          "id": "assessment-evidence.evidence-interpretation",
          "name": "學習證據判讀"
        },
        {
          "id": "assessment-evidence.data-ethics",
          "name": "資料倫理"
        }
      ]
    },
    {
      "id": "technology-ai",
      "name": "科技與 AI 素養",
      "coreQuestion": "我如何負責任地運用工具擴大學習？",
      "competencies": [
        {
          "id": "technology-ai.digital-resources",
          "name": "數位資源選擇與改編"
        },
        {
          "id": "technology-ai.learning-technology",
          "name": "學習科技整合"
        },
        {
          "id": "technology-ai.ai-output-evaluation",
          "name": "AI 輸出判讀"
        },
        {
          "id": "technology-ai.prompt-design",
          "name": "提示設計"
        },
        {
          "id": "technology-ai.privacy-safety",
          "name": "隱私與安全"
        },
        {
          "id": "technology-ai.copyright",
          "name": "著作權"
        },
        {
          "id": "technology-ai.accessibility",
          "name": "無障礙"
        },
        {
          "id": "technology-ai.learner-digital-literacy",
          "name": "學習者數位素養"
        }
      ]
    },
    {
      "id": "ethics-reflection-community",
      "name": "專業倫理、反思與社群",
      "coreQuestion": "我如何持續成為更好的老師？",
      "competencies": [
        {
          "id": "ethics-reflection-community.professional-ethics",
          "name": "專業倫理"
        },
        {
          "id": "ethics-reflection-community.reflection",
          "name": "反思"
        },
        {
          "id": "ethics-reflection-community.teacher-inquiry",
          "name": "教學探究"
        },
        {
          "id": "ethics-reflection-community.peer-collaboration",
          "name": "同儕觀課與協作"
        },
        {
          "id": "ethics-reflection-community.research-literacy",
          "name": "研究素養"
        },
        {
          "id": "ethics-reflection-community.professional-growth",
          "name": "持續專業成長"
        },
        {
          "id": "ethics-reflection-community.knowledge-sharing",
          "name": "知識分享"
        }
      ]
    }
  ],
};

const DEMO = {
  challenge:
    "A supervisor said the teacher's group-class teaching lacked structure; students understood grammar but were afraid to speak in whole-class discussion.",
  baselineEvidence:
    "28 students; 5 spoke during a 10-minute discussion; most answers were 2-5 words; teacher wait time was about 1 second.",
  hypotheses: [
    "The objective stopped at completing grammar exercises, and the activity jumped from explanation to whole-class speaking without low-risk rehearsal or scaffolding.",
    "The social risk of whole-class speaking and short wait time limited students' opportunity to organize language and participate.",
  ],
  priorityCompetencyIds: [
    "instructional-design.backward-design",
    "classroom-interaction.participation-structures",
    "instructional-design.scaffolding",
    "classroom-interaction.wait-time",
  ],
  experiment: [
    "90 seconds of pair rehearsal",
    "sentence frames",
    "5 seconds of wait time after questions",
  ],
  afterEvidence:
    "16 students spoke; most used complete sentence frames and added reasons.",
};

export class App {
  static page = {
    version: 0,
    savedCycle: null,
    draft: null,
    liveDiagnosis: createLiveDiagnosisState(),
    resourceLibrary: null,
    resourceLibraryErrors: [],
    persistence: null,

    configureStorage(storage) {
      this.persistence = storage ? createGrowthCyclePersistence({ storage }) : null;
      return this.hydrateSavedCycle();
    },

    ensurePersistence() {
      if (!this.persistence && globalThis.localStorage) {
        try {
          this.persistence = createGrowthCyclePersistence({ storage: globalThis.localStorage });
        } catch {
          this.persistence = null;
        }
      }
      return this.persistence;
    },

    hydrateSavedCycle() {
      const persistence = this.ensurePersistence();
      if (persistence) this.savedCycle = persistence.load();
      return structuredClone(this.savedCycle);
    },

    approvedResourceIds() {
      return (this.resourceLibrary?.resources || [])
        .filter((resource) => resource.approvalStatus === "approved")
        .map((resource) => resource.id);
    },

    resourceLibraryStatus() {
      const resources = this.resourceLibrary?.resources || [];
      return {
        loaded: Boolean(this.resourceLibrary),
        errors: [...this.resourceLibraryErrors],
        total: resources.length,
        approved: resources.filter((r) => r.approvalStatus === "approved").length,
        pendingHumanApproval: resources.filter((r) => r.approvalStatus === "pending-human-approval").length,
      };
    },

    setResourceLibrary(library) {
      this.resourceLibraryErrors = validateResourceLibrary(library, FRAMEWORK_SUMMARY);
      this.resourceLibrary = this.resourceLibraryErrors.length ? null : structuredClone(library);
      return { ok: this.resourceLibraryErrors.length === 0, ...this.resourceLibraryStatus() };
    },

    getResourceLibrary() {
      return structuredClone({
        status: this.resourceLibraryStatus(),
        library: this.resourceLibrary,
      });
    },

    recommendResources(resourceIds) {
      if (!this.resourceLibrary) return { ok: false, reason: "Resource library is not loaded or failed validation." };
      try {
        return { ok: true, resources: structuredClone(recommendResources(this.resourceLibrary, resourceIds)) };
      } catch (error) {
        return { ok: false, reason: error.message };
      }
    },

    createLearningPath(args) {
      if (!this.resourceLibrary) return { ok: false, reason: "Resource library is not loaded or failed validation." };
      try {
        return { ok: true, learningPath: createApprovedLearningPath(this.resourceLibrary, args) };
      } catch (error) {
        return { ok: false, reason: error.message };
      }
    },

    validateDiagnosis(diagnosis) {
      return validateDiagnosisOutput(diagnosis, {
        competencyIds: COMPETENCY_IDS,
        resourceIds: this.approvedResourceIds(),
        citationIds: [],
      });
    },

    submitLiveDiagnosis({ draft = {}, output } = {}) {
      const cleanDraft = sanitizeDiagnosisArtifacts({ record: draft }).record || {};
      const result = this.validateDiagnosis(output);
      if (!result.ok) {
        this.liveDiagnosis = {
          ...createDiagnosisFailureState("invalid-model-output", cleanDraft),
          validationErrors: result.errors,
        };
        return { ok: false, errors: result.errors, liveDiagnosis: structuredClone(this.liveDiagnosis) };
      }
      this.liveDiagnosis = {
        mode: "live-byok",
        status: "diagnosis-ready",
        draft: cleanDraft,
        diagnosis: result.value,
        error: null,
      };
      return { ok: true, liveDiagnosis: structuredClone(this.liveDiagnosis) };
    },

    getState() {
      return structuredClone({
        version: this.version,
        draft: this.draft,
        savedCycle: this.savedCycle,
        liveDiagnosis: this.liveDiagnosis,
        resourceLibrary: this.resourceLibraryStatus(),
      });
    },

    getFramework() {
      return structuredClone(FRAMEWORK_SUMMARY);
    },

    getDemo() {
      return structuredClone({ ...DEMO, guidedDemo: GUIDED_DEMO });
    },

    checkDraft(args) {
      if (!args?.challenge?.trim()) return { ok: false, reason: "A challenge is required.", field: "challenge" };
      const ids = args.priorityCompetencyIds || [];
      if (!Array.isArray(ids) || ids.length > 4) return { ok: false, reason: "Choose at most four priority competencies.", field: "priorityCompetencyIds" };
      const unknown = ids.filter((id) => !COMPETENCY_IDS.includes(id));
      if (unknown.length) return { ok: false, reason: `Unknown competency IDs: ${unknown.join(", ")}`, field: "priorityCompetencyIds" };
      if (args.diagnosis !== undefined) {
        const validation = this.validateDiagnosis(args.diagnosis);
        if (!validation.ok) {
          return {
            ok: false,
            reason: `Diagnosis failed structured validation: ${validation.errors.map((e) => e.message).join(" ")}`,
            field: "diagnosis",
            errors: validation.errors,
          };
        }
      }
      return { ok: true };
    },

    setDraft(args) {
      const check = this.checkDraft(args);
      if (!check.ok) return check;
      this.version += 1;
      this.draft = sanitizeGrowthCycle({
        challenge: args.challenge.trim(),
        context: args.context?.trim() || "",
        evidenceSummary: args.evidenceSummary?.trim() || "",
        priorityCompetencyIds: [...(args.priorityCompetencyIds || [])],
        ...(args.diagnosis !== undefined ? { diagnosis: this.validateDiagnosis(args.diagnosis).value } : {}),
        version: this.version,
      });
      return { ok: true, draft: structuredClone(this.draft) };
    },

    checkSave(args) {
      if (!args?.challenge?.trim()) return { ok: false, reason: "A challenge is required.", field: "challenge" };
      if (!args?.evidenceSummary?.trim()) return { ok: false, reason: "Baseline evidence is required before saving a diagnosis cycle.", field: "evidenceSummary" };
      if (!Array.isArray(args.priorityCompetencyIds) || args.priorityCompetencyIds.length === 0 || args.priorityCompetencyIds.length > 4) {
        return { ok: false, reason: "Choose between one and four priority competencies.", field: "priorityCompetencyIds" };
      }
      const unknown = args.priorityCompetencyIds.filter((id) => !COMPETENCY_IDS.includes(id));
      if (unknown.length) return { ok: false, reason: `Unknown competency IDs: ${unknown.join(", ")}`, field: "priorityCompetencyIds" };
      if (args.diagnosis !== undefined) {
        const validation = this.validateDiagnosis(args.diagnosis);
        if (!validation.ok) {
          return {
            ok: false,
            reason: `Diagnosis failed structured validation: ${validation.errors.map((e) => e.message).join(" ")}`,
            field: "diagnosis",
            errors: validation.errors,
          };
        }
      }
      return { ok: true };
    },

    // The runtime confirmation dialog (or workspace UI confirm) is the explicit
    // confirmation; persistence.save additionally requires confirmed:true.
    saveGrowthCycle(args, { confirmed = true } = {}) {
      const check = this.checkSave(args);
      if (!check.ok) return check;
      if (confirmed !== true) return { ok: false, reason: "Explicit confirmation is required before saving." };
      this.version += 1;
      const cycle = sanitizeGrowthCycle({
        ...(args.id ? { id: args.id } : {}),
        ...(args.mode ? { mode: args.mode } : {}),
        challenge: args.challenge.trim(),
        context: args.context?.trim() || "",
        evidenceSummary: args.evidenceSummary.trim(),
        priorityCompetencyIds: [...args.priorityCompetencyIds],
        ...(args.diagnosis !== undefined ? { diagnosis: this.validateDiagnosis(args.diagnosis).value } : {}),
        ...(args.confirmedHypothesis ? { confirmedHypothesis: args.confirmedHypothesis } : {}),
        ...(args.baselineEvidence ? { baselineEvidence: args.baselineEvidence } : {}),
        ...(args.guidedDemoState ? { guidedDemoState: args.guidedDemoState } : {}),
        frameworkVersion: args.frameworkVersion || "0.1.0",
        version: this.version,
      });
      const persistence = this.ensurePersistence();
      if (persistence) {
        const result = persistence.save(cycle, { confirmed: true });
        if (!result.ok) return result;
        this.savedCycle = result.savedCycle;
      } else {
        this.savedCycle = { ...cycle, id: cycle.id || `cycle-${Date.now()}`, savedAt: new Date().toISOString() };
      }
      return { ok: true, savedCycle: structuredClone(this.savedCycle) };
    },

    exportSavedCycle(format) {
      const persistence = this.ensurePersistence();
      const cycle = this.savedCycle || persistence?.load();
      if (!cycle) return { ok: false, reason: "No saved growth cycle to export." };
      if (!persistence) return { ok: false, reason: "Local storage is unavailable in this browser." };
      return format === "json"
        ? { ok: true, filename: "open-educator-web-growth-cycle.json", mimeType: "application/json", content: persistence.exportJson(cycle) }
        : { ok: true, filename: "open-educator-web-growth-cycle.md", mimeType: "text/markdown", content: persistence.exportMarkdown(cycle) };
    },

    deleteAllLocalData({ confirmed = false } = {}) {
      if (confirmed !== true) return { ok: false, reason: "Explicit confirmation is required before deleting local data." };
      const persistence = this.ensurePersistence();
      const result = persistence ? persistence.deleteAll() : { ok: true, deletedCount: 0 };
      this.savedCycle = null;
      this.draft = null;
      this.liveDiagnosis = createLiveDiagnosisState();
      this.version += 1;
      return result;
    },
  };
}

export const COMPETENCY_IDS = [
  "learner-context.language-acquisition",
  "learner-context.needs-analysis",
  "learner-context.motivation-affect",
  "learner-context.learner-differences",
  "learner-context.sociocultural-context",
  "learner-context.inclusion-needs",
  "language-expertise.target-language-proficiency",
  "language-expertise.phonology",
  "language-expertise.vocabulary",
  "language-expertise.grammar",
  "language-expertise.discourse",
  "language-expertise.pragmatics",
  "language-expertise.culture",
  "language-expertise.contrastive-analysis",
  "language-expertise.error-analysis",
  "instructional-design.learning-objectives",
  "instructional-design.backward-design",
  "instructional-design.sequencing",
  "instructional-design.materials",
  "instructional-design.task-design",
  "instructional-design.scaffolding",
  "instructional-design.differentiation-design",
  "classroom-interaction.explanation-modeling",
  "classroom-interaction.questioning",
  "classroom-interaction.wait-time",
  "classroom-interaction.participation-structures",
  "classroom-interaction.classroom-management",
  "classroom-interaction.pacing",
  "classroom-interaction.responsive-teaching",
  "classroom-interaction.inclusive-interaction",
  "assessment-evidence.assessment-literacy",
  "assessment-evidence.formative-assessment",
  "assessment-evidence.summative-assessment",
  "assessment-evidence.rubrics",
  "assessment-evidence.feedback",
  "assessment-evidence.evidence-interpretation",
  "assessment-evidence.data-ethics",
  "technology-ai.digital-resources",
  "technology-ai.learning-technology",
  "technology-ai.ai-output-evaluation",
  "technology-ai.prompt-design",
  "technology-ai.privacy-safety",
  "technology-ai.copyright",
  "technology-ai.accessibility",
  "technology-ai.learner-digital-literacy",
  "ethics-reflection-community.professional-ethics",
  "ethics-reflection-community.reflection",
  "ethics-reflection-community.teacher-inquiry",
  "ethics-reflection-community.peer-collaboration",
  "ethics-reflection-community.research-literacy",
  "ethics-reflection-community.professional-growth",
  "ethics-reflection-community.knowledge-sharing"
];
