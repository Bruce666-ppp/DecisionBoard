export type Stage = 'preparation' | 'analysis' | 'cross-examination' | 'revision-voting' | 'synthesis';
export type MeetingStatus = 'preparing' | 'running' | 'paused' | 'completed';
export type Stance = 'support' | 'conditional' | 'abstain';
export type GenerationMode = 'demo' | 'live';
export type AppLanguage = 'en' | 'zh-CN' | 'zh-TW';
export type DisplayDensity = 'compact' | 'comfortable' | 'large';
export type RecognitionLocale = 'en-US' | 'zh-CN' | 'yue-Hant-HK';
export type DraftProvenance = 'stated' | 'suggested' | 'needs-review' | 'user-confirmed';
export type SpeechState = 'ready' | 'listening' | 'processing' | 'stopped' | 'interrupted' | 'permissionDenied' | 'unavailable' | 'error';
export interface DecisionOption { id: string; label: string; description: string }
export interface AgentProfile { id: string; name: string; role: string; principles: string; prompt: string; enabled: boolean; order: number }
export type Committee = AgentProfile[];
export interface AgentMessage {
  id: string; agentId: string; agentName: string; roundId: string; timestamp: string; content: string;
  referencedArgumentIds: string[]; type: string; generationMode: GenerationMode;
  demoTemplate?: {
    stage: Stage; variant: number; question: string; options: string[]; background: string;
    role: string; principles: string; prompt: string; intervention?: string;
  };
}
export interface MeetingRound { id: string; stage: Stage; status: string; messages: AgentMessage[] }
export interface UserIntervention { id: string; content: string; targetAgentId?: string; timestamp: string }
export interface Argument { id: string; meetingId: string; authorAgentId: string; content: string; referencedArgumentIds: string[]; relation: 'supports' | 'challenges' | 'questions' }
export interface Vote { agentId: string; selectedOptionId?: string; stance: Stance; confidence: number; reason: string; reasonKey?: 'support' | 'conditional' | 'abstain' }
export interface MeetingConfig { templateId: string; debateRounds: number; criticEnabled: boolean; mode: 'guided' | 'focused' }
export interface ProviderConfig { providerId: string; displayName: string; configured: boolean; generationMode: GenerationMode }
export interface DecisionReport {
  summary: string; options: string[]; keyArguments: string[]; agreements: string[]; disagreements: string[];
  votes: Vote[]; minorityOpinions: string[]; risks: string[]; missingEvidence: string[]; nextSteps: string[]; limitations: string[];
}
export interface Meeting {
  id: string; title: string; question: string; background: string; options: DecisionOption[]; objectives: string[];
  constraints: string[]; budget: string; context: string; status: MeetingStatus; createdAt: string; updatedAt: string;
  templateId: string; committee: Committee; rounds: MeetingRound[]; interventions: UserIntervention[]; votes: Vote[]; report?: DecisionReport;
  simulationConfig?: { debateRounds: number; criticEnabled: boolean; mode: 'guided' | 'focused' };
}
export interface DraftValue { value: string; provenance: DraftProvenance }
export interface DecisionBrief {
  transcript: string;
  title: DraftValue;
  question: DraftValue;
  background: DraftValue;
  options: DraftValue[];
  objectives: DraftValue[];
  constraints: DraftValue[];
  budget: DraftValue;
  deadline: DraftValue;
  stakeholders: DraftValue[];
  uncertainties: DraftValue[];
  missingInformation: string[];
  recommendedTemplate: string;
}
export interface JustTalkDraft { transcript: string; brief?: DecisionBrief }
export interface Preferences {
  language: AppLanguage;
  theme: 'light' | 'dark';
  mode: 'guided' | 'focused';
  rounds: number;
  criticEnabled: boolean;
  density: DisplayDensity;
  recognitionLocale: RecognitionLocale;
}
