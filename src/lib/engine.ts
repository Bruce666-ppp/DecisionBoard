import type { AgentProfile, DecisionOption, DecisionReport, Meeting, MeetingRound, Stage, Vote } from './model';

export const defaultCommittee: AgentProfile[] = [
  { id: 'strategist', name: 'Mara Chen', role: 'Product Strategist', principles: 'User needs, product value, positioning, priorities, and competitive advantage', prompt: 'Look beyond the immediate quarter. Identify strategic trade-offs.', enabled: true, order: 0 },
  { id: 'technical', name: 'Elliot Reed', role: 'Technical Expert', principles: 'Feasibility, engineering effort, architecture, and technical risk', prompt: 'Pressure-test what it takes to make this real.', enabled: true, order: 1 },
  { id: 'business', name: 'Priya Nair', role: 'Business Analyst', principles: 'Commercial value, return on investment, market opportunity, and sustainability', prompt: 'Make the economics legible; show assumptions.', enabled: true, order: 2 },
  { id: 'customer', name: 'Noah Alvarez', role: 'User Advocate', principles: 'Usability, accessibility, adoption, and the interests of affected people', prompt: 'Represent the people affected by this decision.', enabled: true, order: 3 },
  { id: 'risk', name: 'June Okafor', role: 'Risk Analyst', principles: 'Failure modes, uncertainty, opportunity cost, and mitigation', prompt: 'Find the strongest reason this could fail.', enabled: true, order: 4 },
  { id: 'critic', name: 'Samira Patel', role: 'Independent Critic', principles: 'Logic gaps, hidden assumptions, evidence quality, and counterarguments', prompt: 'Challenge weak reasoning without disagreeing for its own sake.', enabled: true, order: 5 },
  { id: 'moderator', name: 'Alex Morgan', role: 'AI Moderator', principles: 'Clarity, balance, evidence before certainty', prompt: 'Keep the room fair and distinguish evidence from inference.', enabled: true, order: 6 },
];

const dateAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString();
const opts = (...labels: string[]): DecisionOption[] => labels.map((label, i) => ({ id: `option-${i + 1}`, label, description: '' }));

export function makeReport(title: string, options: DecisionOption[], votes: Vote[], question = ''): DecisionReport {
  const winner = options.find(o => votes.filter(v => v.selectedOptionId === o.id).length === Math.max(0, ...options.map(x => votes.filter(v => v.selectedOptionId === x.id).length)));
  const abstentions = votes.filter(v => v.stance === 'abstain').length;
  const conditional = votes.filter(v => v.stance === 'conditional').length;
  const nonWinning = votes.filter(v => v.selectedOptionId && v.selectedOptionId !== winner?.id);
  const dissent = [
    ...nonWinning.map(v => {
      const agent = defaultCommittee.find(a => a.id === v.agentId);
      return `${agent?.role ?? 'A committee member'} selected a different option: ${options.find(o => o.id === v.selectedOptionId)?.label ?? 'another option'}.`;
    }),
    ...votes.filter(v => v.stance === 'abstain').map(v => `${defaultCommittee.find(a => a.id === v.agentId)?.role ?? 'A committee member'} abstained: ${v.reason}`),
  ];
  return {
    summary: `${question ? `For “${question},” ` : ''}the committee leans toward ${winner?.label ?? 'a staged decision'}, while recommending that the decision remain reversible until key assumptions are tested. ${conditional ? `${conditional} vote${conditional === 1 ? ' is' : 's are'} conditional` : 'No votes were marked conditional'}${abstentions ? ` and ${abstentions} member${abstentions === 1 ? ' abstained' : 's abstained'}` : ''}. This is a simulated synthesis—not a prediction or instruction.`,
    options: options.map(o => o.label),
    keyArguments: [
      winner ? `${winner.label} received the most simulated support; treat that as a prompt for discussion, not proof that it is best.` : 'The room did not produce enough option-level votes to identify a leading choice.',
      'Execution capacity is a constraint, not an afterthought; name an owner before approval.',
      'The quality of the decision depends on evidence that is not yet in the room.',
    ],
    agreements: ['Define a clear review date and a measurable signal of success.', 'Document the assumptions that would change the recommendation.'],
    disagreements: ['How much evidence is enough before moving?', 'Whether speed creates a durable advantage or simply shifts risk forward.'],
    votes, minorityOpinions: dissent.length ? dissent : ['No separate minority vote was recorded. Review conditional support and missing evidence before treating this as consensus.'],
    risks: ['Optimistic estimates may understate the effort required.', 'A short-term win could narrow future options.', 'Quiet stakeholders may carry costs not reflected in the room.'],
    missingEvidence: ['Validated cost and capacity estimates', 'Input from the people most affected', 'A baseline for measuring the result'],
    nextSteps: ['Name a decision owner and set a review date.', 'Gather the missing evidence listed above.', 'Agree on a stop / continue threshold before committing.'],
    limitations: ['All committee voices and conclusions are deterministic simulated examples.', 'No external model, source, or live data was used.', 'The meeting owner remains responsible for the final decision.'],
  };
}

export function demoExamples(): Meeting[] {
  const seed = [
    { title: 'Hong Kong or Shenzhen?', question: 'Should a fresh graduate prioritize working in Hong Kong or Shenzhen?', background: 'A new graduate has opportunities in both cities. The decision depends on role quality, learning, compensation, cost of living, support networks, and longer-term career options.', options: opts('Start a career in Hong Kong', 'Start a career in Shenzhen', 'Compare both offers before choosing'), days: 2 },
    { title: 'Build mobile first, or start on the web?', question: 'Should a startup develop a native mobile application or a responsive web application first?', background: 'The startup has limited engineering capacity and needs to learn which product direction best serves its first users before making a larger investment.', options: opts('Build a native mobile app', 'Launch a responsive web app', 'Test demand before committing'), days: 8 },
    { title: 'Prototype first, or validate the research?', question: 'Should a university research project prioritize prototype development or experimental validation?', background: 'The research team has a limited project window. A prototype could demonstrate feasibility, while validation could reduce uncertainty about the central hypothesis.', options: opts('Build a working prototype', 'Prioritize experimental validation', 'Run a small parallel test'), days: 17 },
  ];
  return seed.map((s, i) => {
    const votes: Vote[] = defaultCommittee.filter(a => a.id !== 'moderator').map((a, j) => ({ agentId: a.id, selectedOptionId: s.options[(i + j % s.options.length) % s.options.length].id, stance: j === 4 ? 'conditional' : 'support', confidence: 58 + ((j * 7 + i * 3) % 34), reason: `${a.role} sees a credible path, with assumptions to validate.` }));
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

const stageCopy: Record<Stage, string[]> = {
  preparation: ['I am grounding the discussion in the decision context and separating known facts from assumptions.', 'Before weighing options, I want to make explicit what the decision is optimizing for.', 'The room should identify missing information without letting it become a reason to stop.'],
  analysis: ['I would compare the options against the stated objective, not just their apparent speed.', 'The strongest case is the option that creates learning while keeping downside contained.', 'This choice has an opportunity cost: capacity spent here cannot be spent elsewhere.'],
  'cross-examination': ['What specific evidence would change our position? The threshold still needs to be named.', 'Who carries the risk if the best-case assumptions do not hold?', 'An early commitment can make later choices harder; test whether that trade-off is acceptable.'],
  'revision-voting': ['My view is conditional: proceed only with a named owner and a review point.', 'I can support a reversible first step, not an open-ended commitment.', 'The evidence is incomplete, so confidence should be modest rather than absolute.'],
  synthesis: ['A useful decision is one the owner can explain, revisit, and learn from.', 'Preserve the minority view in the record; disagreement is decision material.', 'The person convening this room owns the final call.'],
};

const roleLens: Record<string, string> = {
  'Product Strategist': 'I am weighing user value, product focus, and whether this creates a durable position.',
  'Technical Expert': 'I am testing feasibility, implementation effort, dependencies, and technical risk.',
  'Business Analyst': 'I am weighing commercial value, resource allocation, and what would make this sustainable.',
  'User Advocate': 'I am considering how this affects real users, including access and the effort asked of them.',
  'Risk Analyst': 'I am looking for downside exposure, uncertainty, and practical ways to reduce risk.',
  'Independent Critic': 'I am checking the logic for unsupported assumptions and the strongest fair counterargument.',
};

export function runStage(meeting: Meeting, stage: Stage, roundOrdinal = 0): MeetingRound {
  const enabled = meeting.committee.filter(a => a.enabled && (stage === 'preparation' || stage === 'synthesis' ? a.id === 'moderator' : a.id !== 'moderator') && !(stage === 'cross-examination' && meeting.simulationConfig?.criticEnabled === false && a.id === 'critic')).sort((a, b) => a.order - b.order);
  const roundId = `${stage}-${meeting.rounds.length}-${roundOrdinal}-${Date.now()}`;
  const messages = enabled.map((agent, i) => {
    const relevantIntervention = [...meeting.interventions].reverse().find(item => !item.targetAgentId || item.targetAgentId === agent.id);
    return {
      id: `${roundId}-${agent.id}`, agentId: agent.id, agentName: agent.name, roundId, timestamp: new Date(Date.now() + i * 5).toISOString(),
      content: stage === 'preparation'
        ? `${stageCopy[stage][i % stageCopy[stage].length]} The question is: “${meeting.question}”. ${meeting.options.length ? `Options: ${meeting.options.map(o => o.label).join('; ')}.` : 'The committee will propose starting options.'}`
        : `${roleLens[agent.role] ?? agent.principles} ${agent.prompt ? `Perspective prompt: ${agent.prompt}` : ''} ${stage === 'revision-voting' && agent.id === 'customer' ? 'After considering the challenge, I have revised my position: a limited test is preferable to a full commitment because it gives users a chance to shape the next step.' : stageCopy[stage][(i + (stage === 'cross-examination' ? 1 : 0)) % stageCopy[stage].length]} The decision is “${meeting.question}”. ${meeting.options.length ? `Options in view: ${meeting.options.map(o => o.label).join('; ')}.` : ''}${meeting.background ? ` Context: ${meeting.background}` : ''}${relevantIntervention ? ` The user asked: “${relevantIntervention.content}”.` : ''}`,
      referencedArgumentIds: stage === 'cross-examination'
        ? meeting.rounds.filter(r => r.stage === 'analysis').flatMap(r => r.messages).slice(0, 2).map(m => m.id)
        : [], type: stage === 'revision-voting' ? 'vote' : stage, generationMode: 'demo' as const,
    };
  });
  return { id: roundId, stage, status: 'complete', messages };
}

export function castDemoVotes(meeting: Meeting): Vote[] {
  const voters = meeting.committee.filter(a => a.enabled && a.id !== 'moderator');
  return voters.map((agent, i) => ({
    agentId: agent.id, selectedOptionId: i === voters.length - 1 || meeting.options.length === 0 ? undefined : meeting.options[(i + (i % 3 === 0 ? 0 : 1)) % meeting.options.length]?.id,
    stance: i === voters.length - 1 ? 'abstain' : i % 3 === 1 ? 'conditional' : 'support',
    confidence: 54 + (i * 7) % 39,
    reason: i === voters.length - 1 ? 'The available evidence does not support a confident choice yet.' : i % 3 === 1 ? 'Support depends on a review point and explicit success criteria.' : 'A viable path, provided the key assumptions are tested.',
  }));
}
