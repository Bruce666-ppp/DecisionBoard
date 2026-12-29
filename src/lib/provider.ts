import type { AgentProfile, AppLanguage, DecisionBrief, GenerationMode, Meeting, ProviderConfig } from './model';

export interface AgentTurnRequest {
  meeting: Meeting;
  outputLanguage: AppLanguage;
  agent: AgentProfile;
  stage: Meeting['rounds'][number]['stage'];
  priorPublicMessages: Meeting['rounds'][number]['messages'];
  userInterventions: Meeting['interventions'];
}

export interface AgentTurnResult {
  content: string;
  generationMode: GenerationMode;
}

/**
 * Boundary for a future approved live provider.
 * V0.1 intentionally ships only the local deterministic demo engine.
 */
export interface AIProvider {
  readonly config: ProviderConfig;
  generateTurn(request: AgentTurnRequest): Promise<AgentTurnResult>;
}

export interface MeetingOrchestrator {
  runStage(meeting: Meeting, stage: AgentTurnRequest['stage']): Promise<Meeting>;
}

export type ExtractionMode = 'manual' | 'local-draft' | 'live-ai';

export interface IntentExtractionRequest {
  transcript: string;
  outputLanguage: AppLanguage;
}

export interface IntentExtractor {
  readonly mode: ExtractionMode;
  readonly configured: boolean;
  extract(request: IntentExtractionRequest): Promise<DecisionBrief>;
}

/**
 * Contract for a future secure server-side extractor. No implementation makes
 * network requests until the user explicitly configures an approved provider.
 */
export const liveIntentExtractorStatus = {
  mode: 'live-ai' as const,
  configured: false,
};

export const liveProviderStatus: ProviderConfig = {
  providerId: 'none',
  displayName: 'Not configured',
  configured: false,
  generationMode: 'demo',
};
