import type { AgentProfile, GenerationMode, Meeting, ProviderConfig } from './model';

export interface AgentTurnRequest {
  meeting: Meeting;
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

export const liveProviderStatus: ProviderConfig = {
  providerId: 'none',
  displayName: 'Not configured',
  configured: false,
  generationMode: 'demo',
};
