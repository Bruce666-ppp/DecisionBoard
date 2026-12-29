import type { AgentProfile, AgentMessage, AppLanguage, DecisionOption, DecisionReport, Meeting, MeetingRound, Stage, Vote } from './model';
import { localizeDemoMessage, makeLocalizedReport, localizeVoteReason } from './demo-localization';

export const defaultCommittee: AgentProfile[] = [
  { id: 'strategist', name: 'Mara Chen', role: 'Product Strategist', principles: 'User needs, product value, positioning, priorities, and competitive advantage', prompt: 'Look beyond the immediate quarter. Identify strategic trade-offs.', enabled: true, order: 0 },
  { id: 'technical', name: 'Elliot Reed', role: 'Technical Expert', principles: 'Feasibility, engineering effort, architecture, and technical risk', prompt: 'Pressure-test what it takes to make this real.', enabled: true, order: 1 },
  { id: 'business', name: 'Priya Nair', role: 'Business Analyst', principles: 'Commercial value, return on investment, market opportunity, and sustainability', prompt: 'Make the economics legible; show assumptions.', enabled: true, order: 2 },
  { id: 'customer', name: 'Noah Alvarez', role: 'User Advocate', principles: 'Usability, accessibility, adoption, and the interests of affected people', prompt: 'Represent the people affected by this decision.', enabled: true, order: 3 },
  { id: 'risk', name: 'June Okafor', role: 'Risk Analyst', principles: 'Failure modes, uncertainty, opportunity cost, and mitigation', prompt: 'Find the strongest reason this could fail.', enabled: true, order: 4 },
  { id: 'critic', name: 'Samira Patel', role: 'Independent Critic', principles: 'Logic gaps, hidden assumptions, evidence quality, and counterarguments', prompt: 'Challenge weak reasoning without disagreeing for its own sake.', enabled: true, order: 5 },
  { id: 'moderator', name: 'Alex Morgan', role: 'Moderator', principles: 'Clarity, balance, evidence before certainty', prompt: 'Keep the room fair and distinguish evidence from inference.', enabled: true, order: 6 },
];

const dateAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString();
const opts = (...labels: string[]): DecisionOption[] => labels.map((label, i) => ({ id: `option-${i + 1}`, label, description: '' }));

export function makeReport(
  _title: string,
  options: DecisionOption[],
  votes: Vote[],
  question = '',
  language: AppLanguage = 'en',
  committee: AgentProfile[] = defaultCommittee,
  templateId = 'standard',
): DecisionReport {
  return makeLocalizedReport(options, votes, question, language, committee, templateId);
}

export function demoExamples(): Meeting[] {
  const seed = [
    { title: 'Hong Kong or Shenzhen?', question: 'Should a fresh graduate prioritize working in Hong Kong or Shenzhen?', background: 'A new graduate has opportunities in both cities. The decision depends on role quality, learning, compensation, cost of living, support networks, and longer-term career options.', options: opts('Start a career in Hong Kong', 'Start a career in Shenzhen', 'Compare both offers before choosing'), days: 2 },
    { title: 'Build mobile first, or start on the web?', question: 'Should a startup develop a native mobile application or a responsive web application first?', background: 'The startup has limited engineering capacity and needs to learn which product direction best serves its first users before making a larger investment.', options: opts('Build a native mobile app', 'Launch a responsive web app', 'Test demand before committing'), days: 8 },
    { title: 'Prototype first, or validate the research?', question: 'Should a university research project prioritize prototype development or experimental validation?', background: 'The research team has a limited project window. A prototype could demonstrate feasibility, while validation could reduce uncertainty about the central hypothesis.', options: opts('Build a working prototype', 'Prioritize experimental validation', 'Run a small parallel test'), days: 17 },
  ];
  return seed.map((s, i) => {
    const votes: Vote[] = defaultCommittee.filter(a => a.id !== 'moderator').map((a, j) => {
      const reasonKey = j === 4 ? 'conditional' as const : 'support' as const;
      return {
        agentId: a.id,
        selectedOptionId: s.options[(i + j % s.options.length) % s.options.length].id,
        stance: reasonKey,
        confidence: 58 + ((j * 7 + i * 3) % 34),
        reason: localizeVoteReason({ agentId: a.id, stance: reasonKey, confidence: 0, reason: '', reasonKey }, 'en'),
        reasonKey,
      };
    });
    const report = makeReport(s.title, s.options, votes, s.question);
    const meeting: Meeting = { id: `sample-${i + 1}`, title: s.title, question: s.question, background: s.background, options: s.options, objectives: ['Make a thoughtful, explainable choice'], constraints: ['Protect team capacity'], budget: '', context: '', status: 'completed', createdAt: dateAgo(s.days), updatedAt: dateAgo(s.days), templateId: 'standard', committee: defaultCommittee.map(a => ({ ...a })), rounds: [], interventions: [], votes, report };
    const preparation = runStage(meeting, 'preparation');
    const analysisOne = runStage({...meeting, rounds:[preparation]}, 'analysis', 0);
    const analysisTwo = runStage({...meeting, rounds:[preparation,analysisOne]}, 'analysis', 1);
    const crossExamination = runStage({...meeting, rounds:[preparation,analysisOne,analysisTwo]}, 'cross-examination');
    const revision = runStage({...meeting, rounds:[preparation,analysisOne,analysisTwo,crossExamination]}, 'revision-voting');
    const synthesis = runStage({...meeting, rounds:[preparation,analysisOne,analysisTwo,crossExamination,revision]}, 'synthesis');
    return {...meeting,rounds:[preparation,analysisOne,analysisTwo,crossExamination,revision,synthesis]};
  });
}

export function runStage(meeting: Meeting, stage: Stage, roundOrdinal = 0): MeetingRound {
  const enabled = meeting.committee.filter(a => a.enabled && (stage === 'preparation' || stage === 'synthesis' ? a.id === 'moderator' : a.id !== 'moderator') && !(stage === 'cross-examination' && meeting.simulationConfig?.criticEnabled === false && a.id === 'critic')).sort((a, b) => a.order - b.order);
  const roundId = `${stage}-${meeting.rounds.length}-${roundOrdinal}-${Date.now()}`;
  const messages = enabled.map((agent, i) => {
    const relevantIntervention = [...meeting.interventions].reverse().find(item => !item.targetAgentId || item.targetAgentId === agent.id);
    return {
      id: `${roundId}-${agent.id}`, agentId: agent.id, agentName: agent.name, roundId, timestamp: new Date(Date.now() + i * 5).toISOString(),
      content: '',
      referencedArgumentIds: stage === 'cross-examination'
        ? meeting.rounds.filter(r => r.stage === 'analysis').flatMap(r => r.messages).slice(0, 2).map(m => m.id)
        : [], type: stage === 'revision-voting' ? 'vote' : stage, generationMode: 'demo' as const,
      demoTemplate: {
        stage,
        variant: i + (stage === 'cross-examination' ? 1 : 0),
        question: meeting.question,
        options: meeting.options.map(option => option.label),
        background: meeting.background,
        role: agent.role,
        principles: agent.principles,
        prompt: agent.prompt,
        intervention: relevantIntervention?.content,
      },
    };
  }).map(message => ({ ...message, content: localizeDemoMessage(message as AgentMessage, 'en') }));
  return { id: roundId, stage, status: 'complete', messages };
}

export function castDemoVotes(meeting: Meeting, language: AppLanguage = 'en'): Vote[] {
  const voters = meeting.committee.filter(a => a.enabled && a.id !== 'moderator');
  return voters.map((agent, i) => {
    const reasonKey = i === voters.length - 1 ? 'abstain' as const : i % 3 === 1 ? 'conditional' as const : 'support' as const;
    const vote: Vote = {
      agentId: agent.id,
      selectedOptionId: i === voters.length - 1 || meeting.options.length === 0 ? undefined : meeting.options[(i + (i % 3 === 0 ? 0 : 1)) % meeting.options.length]?.id,
      stance: reasonKey === 'abstain' ? 'abstain' : reasonKey,
      confidence: 54 + (i * 7) % 39,
      reason: '',
      reasonKey,
    };
    vote.reason = localizeVoteReason(vote, language);
    return vote;
  });
}
