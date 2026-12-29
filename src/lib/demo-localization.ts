import type { AgentMessage, AgentProfile, AppLanguage, DecisionOption, DecisionReport, Stage, Vote } from './model';

const stageCopy: Record<AppLanguage, Record<Stage, string[]>> = {
  en: {
    preparation: [
      'I am grounding the discussion in the decision context and separating known facts from assumptions.',
      'Before weighing options, I want to make explicit what the decision is optimizing for.',
      'The room should identify missing information without letting it become a reason to stop.',
    ],
    analysis: [
      'I would compare the options against the stated objective, not just their apparent speed.',
      'The strongest case is the option that creates learning while keeping downside contained.',
      'This choice has an opportunity cost: capacity spent here cannot be spent elsewhere.',
    ],
    'cross-examination': [
      'What specific evidence would change our position? The threshold still needs to be named.',
      'Who carries the risk if the best-case assumptions do not hold?',
      'An early commitment can make later choices harder; test whether that trade-off is acceptable.',
    ],
    'revision-voting': [
      'My view is conditional: proceed only with a named owner and a review point.',
      'I can support a reversible first step, not an open-ended commitment.',
      'The evidence is incomplete, so confidence should be modest rather than absolute.',
    ],
    synthesis: [
      'A useful decision is one the owner can explain, revisit, and learn from.',
      'Preserve the minority view in the record; disagreement is decision material.',
      'The person convening this room owns the final call.',
    ],
  },
  'zh-CN': {
    preparation: [
      '先把已知事实与假设分开，再根据决策背景展开讨论。',
      '比较方案之前，先明确这项决策要优先实现什么。',
      '讨论室应指出缺失的信息，但不应因此停止思考。',
    ],
    analysis: [
      '我会根据已说明的目标比较方案，而不只看哪一个更快。',
      '更稳妥的方案应能带来新信息，同时控制潜在损失。',
      '每个选择都有机会成本：投入这里的精力就不能用于别处。',
    ],
    'cross-examination': [
      '需要什么具体证据才会改变我们的看法？先说清判断门槛。',
      '如果乐观假设不成立，谁会承担风险？',
      '过早承诺可能压缩后续选择；先检验这种取舍是否可以接受。',
    ],
    'revision-voting': [
      '我的支持有条件：先指定负责人和复查时间。',
      '我支持可撤回的第一步，不支持没有期限的承诺。',
      '现有证据还不完整，信心应保持适度。',
    ],
    synthesis: [
      '好的决策应当能够解释、复查，并从结果中学习。',
      '把少数意见保留在记录中；分歧也是决策依据。',
      '召集这场讨论的人仍然拥有最终决定权。',
    ],
  },
  'zh-TW': {
    preparation: [
      '先把已知事實與假設分開，再根據決策背景展開討論。',
      '比較方案之前，先明確這項決策要優先達成什麼。',
      '討論室應指出缺少的資訊，但不應因此停止思考。',
    ],
    analysis: [
      '我會依照已說明的目標比較方案，而不只看哪一個更快。',
      '較穩妥的方案應能帶來新資訊，同時控制潛在損失。',
      '每個選擇都有機會成本：投入這裡的心力就不能用於別處。',
    ],
    'cross-examination': [
      '需要什麼具體證據才會改變我們的看法？先說清判斷門檻。',
      '如果樂觀假設不成立，誰會承擔風險？',
      '過早承諾可能壓縮後續選擇；先檢驗這種取捨是否能接受。',
    ],
    'revision-voting': [
      '我的支持有條件：先指定負責人和複查時間。',
      '我支持可撤回的第一步，不支持沒有期限的承諾。',
      '現有證據還不完整，信心應保持適度。',
    ],
    synthesis: [
      '好的決策應能解釋、複查，並從結果中學習。',
      '把少數意見保留在記錄中；分歧也是決策依據。',
      '召集這場討論的人仍然擁有最終決定權。',
    ],
  },
};

const roleLens: Record<AppLanguage, Record<string, string>> = {
  en: {
    strategist: 'I am weighing user value, product focus, and whether this creates a durable position.',
    technical: 'I am testing feasibility, implementation effort, dependencies, and technical risk.',
    business: 'I am weighing commercial value, resource allocation, and what would make this sustainable.',
    customer: 'I am considering how this affects people who will use or be affected by the decision.',
    risk: 'I am looking for downside exposure, uncertainty, and practical ways to reduce risk.',
    critic: 'I am checking the logic for unsupported assumptions and the strongest fair counterargument.',
    moderator: 'I am keeping the discussion balanced and separating evidence from inference.',
  },
  'zh-CN': {
    strategist: '我在衡量用户价值、产品重点，以及这是否能形成持久优势。',
    technical: '我在检验可行性、实施工作量、依赖项和技术风险。',
    business: '我在衡量商业价值、资源分配，以及方案能否持续。',
    customer: '我在考虑这项决策会怎样影响使用者和受影响的人。',
    risk: '我在寻找潜在损失、不确定性，以及实际可行的风险缓解办法。',
    critic: '我在检查推理中缺乏依据的假设，并寻找最有力且公平的反方观点。',
    moderator: '我会保持讨论平衡，并区分证据与推断。',
  },
  'zh-TW': {
    strategist: '我在衡量使用者價值、產品重點，以及這是否能形成持久優勢。',
    technical: '我在檢驗可行性、執行工作量、相依項目和技術風險。',
    business: '我在衡量商業價值、資源分配，以及方案能否持續。',
    customer: '我在考慮這項決策會如何影響使用者和受影響的人。',
    risk: '我在尋找潛在損失、不確定性，以及實際可行的風險緩解方式。',
    critic: '我在檢查推理中缺乏依據的假設，並尋找最有力且公平的反方觀點。',
    moderator: '我會維持討論平衡，並區分證據與推論。',
  },
};

const quoteLabels: Record<AppLanguage, { question: string; options: string; background: string; prompt: string; intervention: string }> = {
  en: { question: 'Decision question (your words)', options: 'Options you mentioned', background: 'Background (original wording)', prompt: 'Perspective note (original wording)', intervention: 'Your intervention (original wording)' },
  'zh-CN': { question: '决策问题（保留原话）', options: '你提到的方案', background: '背景（保留原文）', prompt: '视角说明（保留原文）', intervention: '你的发言（保留原文）' },
  'zh-TW': { question: '決策問題（保留原話）', options: '你提到的方案', background: '背景（保留原文）', prompt: '觀點說明（保留原文）', intervention: '你的發言（保留原文）' },
};

export function localizeDemoMessage(message: AgentMessage, language: AppLanguage) {
  const template = message.demoTemplate;
  if (!template || message.generationMode !== 'demo') return message.content;
  const words = quoteLabels[language];
  const generated = stageCopy[language][template.stage][template.variant % stageCopy[language][template.stage].length];
  const role = roleLens[language][message.agentId] ?? roleLens[language].moderator;
  const details: string[] = [];
  if (template.question) details.push(`${words.question}: “${template.question}”`);
  if (template.options.length) details.push(`${words.options}: ${template.options.map(option => `“${option}”`).join('、')}`);
  if (template.background) details.push(`${words.background}: “${template.background}”`);
  if (template.prompt) details.push(`${words.prompt}: “${template.prompt}”`);
  if (template.intervention) details.push(`${words.intervention}: “${template.intervention}”`);

  if (template.stage === 'preparation') return [generated, ...details].join(' ');
  return [role, generated, ...details].join(' ');
}

const roleNames: Record<AppLanguage, Record<string, string>> = {
  en: { strategist: 'Product Strategist', technical: 'Technical Expert', business: 'Business Analyst', customer: 'User Advocate', risk: 'Risk Analyst', critic: 'Independent Critic', moderator: 'Moderator' },
  'zh-CN': { strategist: '产品策略师', technical: '技术专家', business: '商业分析师', customer: '用户代表', risk: '风险分析师', critic: '独立评议人', moderator: '主持人' },
  'zh-TW': { strategist: '產品策略師', technical: '技術專家', business: '商業分析師', customer: '使用者代表', risk: '風險分析師', critic: '獨立評議人', moderator: '主持人' },
};

const templateRoles: Record<AppLanguage, Record<string, Record<string, string>>> = {
  en: {
    research: { strategist: 'Research Strategist', technical: 'Methods & Technical Expert', business: 'Research Analyst', customer: 'Participant Advocate', risk: 'Research Risk Analyst', critic: 'Independent Reviewer' },
    career: { strategist: 'Career Strategist', technical: 'Skills & Feasibility Expert', business: 'Compensation Analyst', customer: 'Personal Values Advocate', risk: 'Career Risk Analyst', critic: 'Independent Critic' },
    startup: { strategist: 'Product Strategist', technical: 'Technical Expert', business: 'Business Analyst', customer: 'Customer Advocate', risk: 'Runway & Risk Analyst', critic: 'Independent Critic' },
    design: { strategist: 'Design Strategist', technical: 'Technical Expert', business: 'Business Analyst', customer: 'User Advocate', risk: 'Accessibility & Risk Analyst', critic: 'Independent Critic' },
    personal: { strategist: 'Long-term Planner', technical: 'Practicality Analyst', business: 'Resource Analyst', customer: 'Personal Values Advocate', risk: 'Risk Analyst', critic: 'Independent Critic' },
  },
  'zh-CN': {
    research: { strategist: '研究策略师', technical: '方法与技术专家', business: '研究分析师', customer: '参与者代表', risk: '研究风险分析师', critic: '独立评审人' },
    career: { strategist: '职业策略师', technical: '技能与可行性专家', business: '薪酬分析师', customer: '个人价值观代表', risk: '职业风险分析师', critic: '独立评议人' },
    startup: { strategist: '产品策略师', technical: '技术专家', business: '商业分析师', customer: '客户代表', risk: '资金与风险分析师', critic: '独立评议人' },
    design: { strategist: '设计策略师', technical: '技术专家', business: '商业分析师', customer: '用户代表', risk: '无障碍与风险分析师', critic: '独立评议人' },
    personal: { strategist: '长期规划师', technical: '可行性分析师', business: '资源分析师', customer: '个人价值观代表', risk: '风险分析师', critic: '独立评议人' },
  },
  'zh-TW': {
    research: { strategist: '研究策略師', technical: '方法與技術專家', business: '研究分析師', customer: '參與者代表', risk: '研究風險分析師', critic: '獨立審查人' },
    career: { strategist: '職涯策略師', technical: '技能與可行性專家', business: '薪酬分析師', customer: '個人價值觀代表', risk: '職涯風險分析師', critic: '獨立評議人' },
    startup: { strategist: '產品策略師', technical: '技術專家', business: '商業分析師', customer: '客戶代表', risk: '資金與風險分析師', critic: '獨立評議人' },
    design: { strategist: '設計策略師', technical: '技術專家', business: '商業分析師', customer: '使用者代表', risk: '無障礙與風險分析師', critic: '獨立評議人' },
    personal: { strategist: '長期規劃師', technical: '可行性分析師', business: '資源分析師', customer: '個人價值觀代表', risk: '風險分析師', critic: '獨立評議人' },
  },
};

export function localizedTemplateRole(templateId: string, agentId: string, language: AppLanguage) {
  return templateRoles[language][templateId]?.[agentId];
}

const reportWords: Record<AppLanguage, {
  summary: (question: string, winner: string, conditional: number, abstentions: number) => string;
  leading: (winner: string) => string;
  noVotes: string;
  capacity: string;
  evidence: string;
  agreement: string[];
  disagreement: string[];
  risks: string[];
  missing: string[];
  steps: string[];
  limitations: string[];
  noDissent: string;
}> = {
  en: {
    summary: (question, winner, conditional, abstentions) => `${question ? `For “${question},” ` : ''}the simulated committee leans toward “${winner || 'a staged decision'}.” Treat that as a prompt for review, not a prediction or instruction. ${conditional ? `${conditional} vote${conditional === 1 ? ' is' : 's are'} conditional` : 'No votes were marked conditional'}${abstentions ? `; ${abstentions} member${abstentions === 1 ? '' : 's'} abstained` : ''}.`,
    leading: winner => `“${winner}” received the most simulated support; treat that as a prompt for discussion, not proof that it is best.`,
    noVotes: 'The room did not produce enough option-level votes to identify a leading choice.',
    capacity: 'Execution capacity is a constraint, not an afterthought; name an owner before approval.',
    evidence: 'The quality of the decision depends on evidence that is not yet in the room.',
    agreement: ['Define a review date and a measurable signal of success.', 'Document the assumptions that would change the recommendation.'],
    disagreement: ['How much evidence is enough before moving?', 'Does speed create a durable advantage or shift risk forward?'],
    risks: ['Optimistic estimates may understate the effort required.', 'A short-term win could narrow future options.', 'Quiet stakeholders may carry costs not reflected in the room.'],
    missing: ['Validated cost and capacity estimates', 'Input from the people most affected', 'A baseline for measuring the result'],
    steps: ['Name a decision owner and set a review date.', 'Gather the missing evidence listed above.', 'Agree on a stop / continue threshold before committing.'],
    limitations: ['Committee voices and conclusions are deterministic simulated examples.', 'No external model, source, or live data was used.', 'The meeting owner remains responsible for the final decision.'],
    noDissent: 'No separate minority vote was recorded. Review conditional support and missing evidence before treating this as consensus.',
  },
  'zh-CN': {
    summary: (question, winner, conditional, abstentions) => `${question ? `针对“${question}”，` : ''}模拟委员会目前更倾向于“${winner || '分阶段决策'}”。这只是供你复核的参考，不是预测或指示。${conditional ? `${conditional} 票附带条件` : '没有附条件的投票'}${abstentions ? `；${abstentions} 位成员弃权` : ''}。`,
    leading: winner => `“${winner}”获得的模拟支持最多；这只是讨论的起点，并不能证明它就是最佳方案。`,
    noVotes: '本次讨论没有足够的方案投票来确定领先选项。',
    capacity: '执行能力应作为明确限制考虑；批准前请指定负责人。',
    evidence: '决策质量取决于尚未纳入讨论的证据。',
    agreement: ['设定复查日期和可衡量的成功指标。', '记录可能改变建议的关键假设。'],
    disagreement: ['采取行动前需要多少证据才足够？', '速度能带来持久优势，还是只是把风险提前？'],
    risks: ['乐观估算可能低估所需工作量。', '短期收益可能缩小未来选择空间。', '讨论中未发声的相关人士可能承担未体现的代价。'],
    missing: ['经过验证的成本与产能估算', '受影响最大人士的意见', '衡量结果的基准'],
    steps: ['指定决策负责人并安排复查日期。', '收集上方列出的缺失证据。', '承诺前先约定停止或继续的门槛。'],
    limitations: ['委员会观点和结论均为确定性模拟示例。', '未使用外部模型、资料来源或实时数据。', '最终决定仍由会议发起人负责。'],
    noDissent: '没有记录到单独的少数投票。将附条件支持和缺失证据视为共识前，请先复核。',
  },
  'zh-TW': {
    summary: (question, winner, conditional, abstentions) => `${question ? `針對「${question}」，` : ''}模擬委員會目前較傾向「${winner || '分階段決策'}」。這只是供你複核的參考，不是預測或指示。${conditional ? `${conditional} 票附帶條件` : '沒有附條件的投票'}${abstentions ? `；${abstentions} 位成員棄權` : ''}。`,
    leading: winner => `「${winner}」獲得的模擬支持最多；這只是討論的起點，不能證明它就是最佳方案。`,
    noVotes: '本次討論沒有足夠的方案投票來確認領先選項。',
    capacity: '執行能力應作為明確限制考量；核准前請指定負責人。',
    evidence: '決策品質取決於尚未納入討論的證據。',
    agreement: ['設定複查日期和可衡量的成功指標。', '記錄可能改變建議的關鍵假設。'],
    disagreement: ['採取行動前需要多少證據才足夠？', '速度能帶來持久優勢，還是只是把風險提前？'],
    risks: ['樂觀估算可能低估所需工作量。', '短期收益可能縮小未來選擇空間。', '討論中未發聲的相關人士可能承擔未呈現的代價。'],
    missing: ['經過驗證的成本與產能估算', '受影響最大人士的意見', '衡量結果的基準'],
    steps: ['指定決策負責人並安排複查日期。', '收集上方列出的缺少證據。', '承諾前先約定停止或繼續的門檻。'],
    limitations: ['委員會觀點和結論均為確定性模擬範例。', '未使用外部模型、資料來源或即時資料。', '最終決定仍由會議發起人負責。'],
    noDissent: '沒有記錄到單獨的少數投票。將附條件支持和缺少證據視為共識前，請先複核。',
  },
};

export function localizeVoteReason(vote: Vote, language: AppLanguage) {
  const key = vote.reasonKey
    ?? (vote.reason.includes('available evidence') ? 'abstain'
      : vote.reason.includes('review point') ? 'conditional'
        : vote.reason.includes('viable path') ? 'support' : undefined);
  if (!key) return vote.reason;
  if (language === 'zh-CN') {
    return key === 'abstain' ? '现有证据不足以支持有把握的选择。' : key === 'conditional' ? '只有设定复查点并明确成功标准后，才支持该方案。' : '这是可行路径，前提是验证关键假设。';
  }
  if (language === 'zh-TW') {
    return key === 'abstain' ? '現有證據不足以支持有把握的選擇。' : key === 'conditional' ? '只有設定複查點並明確成功標準後，才支持該方案。' : '這是可行路徑，前提是驗證關鍵假設。';
  }
  return key === 'abstain' ? 'The available evidence does not support a confident choice yet.' : key === 'conditional' ? 'Support depends on a review point and explicit success criteria.' : 'A viable path, provided the key assumptions are tested.';
}

export function localizeAgentRole(agentId: string, originalRole: string, language: AppLanguage, templateId?: string) {
  const defaultRoles: Record<string, string> = {
    strategist: 'Product Strategist', technical: 'Technical Expert', business: 'Business Analyst',
    customer: 'User Advocate', risk: 'Risk Analyst', critic: 'Independent Critic', moderator: 'AI Moderator',
  };
  if (originalRole === defaultRoles[agentId] || (agentId === 'moderator' && originalRole === 'Moderator')) return roleNames[language][agentId] ?? originalRole;
  for (const sourceLanguage of Object.keys(templateRoles) as AppLanguage[]) {
    for (const [sourceTemplate, roles] of Object.entries(templateRoles[sourceLanguage])) {
      if (roles[agentId] === originalRole) return templateRoles[language][templateId ?? sourceTemplate]?.[agentId] ?? originalRole;
    }
  }
  return originalRole;
}

export function makeLocalizedReport(
  options: DecisionOption[],
  votes: Vote[],
  question: string,
  language: AppLanguage,
  committee: AgentProfile[],
  templateId = 'standard',
): DecisionReport {
  const words = reportWords[language];
  const winner = options.find(option => votes.filter(vote => vote.selectedOptionId === option.id).length === Math.max(0, ...options.map(item => votes.filter(vote => vote.selectedOptionId === item.id).length)));
  const abstentions = votes.filter(vote => vote.stance === 'abstain').length;
  const conditional = votes.filter(vote => vote.stance === 'conditional').length;
  const role = (agentId: string) => {
    const agent = committee.find(item => item.id === agentId);
    return agent ? localizeAgentRole(agent.id, agent.role, language, templateId) : roleNames[language][agentId] ?? (language === 'en' ? 'A committee member' : language === 'zh-CN' ? '委员会成员' : '委員會成員');
  };
  const dissent = [
    ...votes.filter(vote => vote.selectedOptionId && vote.selectedOptionId !== winner?.id).map(vote => {
      const option = options.find(item => item.id === vote.selectedOptionId)?.label ?? '';
      return language === 'en'
        ? `${role(vote.agentId)} selected “${option}” instead.`
        : language === 'zh-CN' ? `${role(vote.agentId)} 选择了“${option}”。` : `${role(vote.agentId)} 選擇了「${option}」。`;
    }),
    ...votes.filter(vote => vote.stance === 'abstain').map(vote => language === 'en'
      ? `${role(vote.agentId)} abstained: ${localizeVoteReason(vote, language)}`
      : language === 'zh-CN' ? `${role(vote.agentId)} 弃权：${localizeVoteReason(vote, language)}` : `${role(vote.agentId)} 棄權：${localizeVoteReason(vote, language)}`),
  ];
  return {
    summary: words.summary(question, winner?.label ?? '', conditional, abstentions),
    options: options.map(option => option.label),
    keyArguments: [winner ? words.leading(winner.label) : words.noVotes, words.capacity, words.evidence],
    agreements: words.agreement,
    disagreements: words.disagreement,
    votes: votes.map(vote => ({ ...vote, reason: localizeVoteReason(vote, language) })),
    minorityOpinions: dissent.length ? dissent : [words.noDissent],
    risks: words.risks,
    missingEvidence: words.missing,
    nextSteps: words.steps,
    limitations: words.limitations,
  };
}
