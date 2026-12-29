import type { AgentProfile, Meeting, Preferences } from './model';
import { defaultCommittee, demoExamples } from './engine';

const KEY = 'decisionboard.v01';
export interface AppState { meetings: Meeting[]; committee: AgentProfile[]; preferences: Preferences }
export const initialState = (): AppState => ({
  meetings: demoExamples(),
  committee: defaultCommittee.map(a => ({ ...a })),
  preferences: { language: 'en', theme: 'light', mode: 'guided', rounds: 2, criticEnabled: true },
});
export function loadState(): AppState {
  try {
    const saved = localStorage.getItem(KEY);
    if (!saved) return initialState();
    const parsed = JSON.parse(saved) as Partial<AppState>;
    const seed = initialState();
    const bundled = new Map(seed.meetings.map(meeting => [meeting.id, meeting]));
    const meetings = Array.isArray(parsed.meetings)
      ? parsed.meetings.map(meeting => meeting.id.startsWith('sample-') ? bundled.get(meeting.id) ?? meeting : meeting)
      : seed.meetings;
    return { meetings, committee: Array.isArray(parsed.committee) ? parsed.committee : seed.committee, preferences: { ...seed.preferences, ...parsed.preferences } };
  } catch { return initialState(); }
}
export function saveState(state: AppState) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage can be disabled by the browser */ }
}
