import type { AppLanguage, RecognitionLocale } from './model';
import type { JustTalkCopy } from '../components/just-talk-view';
import type { DecisionBriefReviewCopy } from '../components/decision-brief-review';

const justTalk: Record<AppLanguage, JustTalkCopy> = {
  en: {
    eyebrow: 'JUST TALK · LOCAL DRAFT',
    title: 'Start with what is on your mind.',
    description: 'Say it casually or type it as it comes. This local draft helps you shape a decision brief without sending your transcript to an AI service.',
    transcriptLabel: 'Your thoughts',
    transcriptHelp: 'The transcript stays editable. You can mix typed and spoken words.',
    transcriptPlaceholder: 'I am weighing a few options, and I am not sure what matters most yet…',
    voiceTitle: 'Speak or type',
    voiceHelp: 'Voice is optional. You can complete this step with text alone.',
    record: 'Start speaking',
    stop: 'Stop listening',
    continue: 'Continue recording',
    clear: 'Clear text',
    organize: 'Organize my thoughts',
    recognitionLanguage: 'Speech recognition',
    outputLanguage: 'System output language',
    privacyTitle: 'Your choice, your control',
    privacyCopy: 'Your browser may process speech through its recognition provider. DecisionBoard saves only editable text, not raw audio.',
    browserNote: 'Speech recognition varies by browser and may not work offline. Typing always remains available.',
    transcriptEmpty: 'No need to organize your thoughts before you begin.',
    statusReady: 'Ready when you are. Speak or start typing.',
    statusListening: 'Listening now. Your words will appear in the transcript.',
    statusProcessing: 'Finishing the last recognized words before stopping.',
    statusStopped: 'Recording stopped. Your transcript is still here.',
    statusInterrupted: 'Listening was interrupted. Your transcript is still here.',
    statusPermissionDenied: 'Microphone permission was not granted. You can still type here.',
    statusUnavailable: 'Speech recognition is unavailable here. You can still type here.',
    statusError: 'Speech recognition ran into a problem. Your text is still here.',
    stateReady: 'Ready',
    stateListening: 'Listening',
    stateProcessing: 'Finishing',
    stateStopped: 'Stopped',
    stateInterrupted: 'Interrupted',
    statePermissionDenied: 'Permission denied',
    stateUnavailable: 'Unavailable',
    stateError: 'Recognition error',
    noOutline: 'No outline needed',
    characterCount: 'characters',
  },
  'zh-CN': {
    eyebrow: '自然表达 · 本地草稿',
    title: '从你正在思考的事开始。',
    description: '想到什么就说什么，也可以直接输入。本地草稿会帮你整理决策简报，不会把文字发送给 AI 服务。',
    transcriptLabel: '你的想法',
    transcriptHelp: '文字可以随时编辑，也可以混合输入和语音识别内容。',
    transcriptPlaceholder: '我正在权衡几个方案，还不确定什么最重要……',
    voiceTitle: '说出来，或直接输入',
    voiceHelp: '语音不是必需的，只用文字也能完成。',
    record: '开始说话',
    stop: '停止聆听',
    continue: '继续录入',
    clear: '清空文字',
    organize: '整理我的想法',
    recognitionLanguage: '语音识别语言',
    outputLanguage: '系统输出语言',
    privacyTitle: '由你决定，始终可控',
    privacyCopy: '浏览器可能会通过其识别服务处理语音。DecisionBoard 只保存可编辑文字，不保存原始音频。',
    browserNote: '语音识别支持因浏览器而异，也可能无法离线使用。你始终可以改为输入文字。',
    transcriptEmpty: '不用先整理好想法，随时都可以开始。',
    statusReady: '准备就绪。你可以说话，也可以直接输入。',
    statusListening: '正在聆听，识别出的文字会显示在上方。',
    statusProcessing: '正在整理最后识别到的文字。',
    statusStopped: '已停止录音，文字仍会保留。',
    statusInterrupted: '语音识别中断了，已识别的文字仍会保留。',
    statusPermissionDenied: '未获得麦克风权限，你仍可直接输入。',
    statusUnavailable: '当前浏览器不支持语音识别，你仍可直接输入。',
    statusError: '语音识别遇到问题，文字仍会保留。',
    stateReady: '准备就绪',
    stateListening: '正在聆听',
    stateProcessing: '正在整理',
    stateStopped: '已停止',
    stateInterrupted: '已中断',
    statePermissionDenied: '未获得权限',
    stateUnavailable: '不可用',
    stateError: '识别错误',
    noOutline: '不需要列提纲',
    characterCount: '个字符',
  },
  'zh-TW': {
    eyebrow: '自然表達 · 本機草稿',
    title: '從你正在思考的事開始。',
    description: '想到什麼就說什麼，也可以直接輸入。本機草稿會協助整理決策簡報，不會把文字傳送給 AI 服務。',
    transcriptLabel: '你的想法',
    transcriptHelp: '文字可以隨時編輯，也可以混合輸入和語音辨識內容。',
    transcriptPlaceholder: '我正在權衡幾個方案，還不確定什麼最重要……',
    voiceTitle: '說出來，或直接輸入',
    voiceHelp: '語音不是必要的，只用文字也能完成。',
    record: '開始說話',
    stop: '停止聆聽',
    continue: '繼續錄入',
    clear: '清除文字',
    organize: '整理我的想法',
    recognitionLanguage: '語音辨識語言',
    outputLanguage: '系統輸出語言',
    privacyTitle: '由你決定，始終可控',
    privacyCopy: '瀏覽器可能會透過其辨識服務處理語音。DecisionBoard 只儲存可編輯文字，不儲存原始音訊。',
    browserNote: '語音辨識支援因瀏覽器而異，也可能無法離線使用。你隨時可以改為輸入文字。',
    transcriptEmpty: '不必先整理好想法，隨時都可以開始。',
    statusReady: '準備就緒。你可以說話，也可以直接輸入。',
    statusListening: '正在聆聽，辨識出的文字會顯示在上方。',
    statusProcessing: '正在整理最後辨識到的文字。',
    statusStopped: '已停止錄音，文字仍會保留。',
    statusInterrupted: '語音辨識中斷了，已辨識的文字仍會保留。',
    statusPermissionDenied: '未取得麥克風權限，你仍可直接輸入。',
    statusUnavailable: '目前瀏覽器不支援語音辨識，你仍可直接輸入。',
    statusError: '語音辨識遇到問題，文字仍會保留。',
    stateReady: '準備就緒',
    stateListening: '正在聆聽',
    stateProcessing: '正在整理',
    stateStopped: '已停止',
    stateInterrupted: '已中斷',
    statePermissionDenied: '未取得權限',
    stateUnavailable: '無法使用',
    stateError: '辨識錯誤',
    noOutline: '不必先列大綱',
    characterCount: '個字元',
  },
};

const review: Record<AppLanguage, Omit<DecisionBriefReviewCopy, 'templateOptions'>> = {
  en: {
    eyebrow: 'REVIEW BEFORE STARTING',
    title: 'A first draft, shaped from your words.',
    description: 'This is a transparent local draft, not AI reasoning. Keep what fits, edit what does not, and confirm the decision yourself.',
    transcriptTitle: 'Original words',
    returnToTalk: 'Back to your thoughts',
    switchToStructured: 'Use structured setup',
    confirm: 'Confirm and build the room',
    titleLabel: 'Meeting title',
    questionLabel: 'Decision question',
    backgroundLabel: 'Background from your transcript',
    optionsLabel: 'Candidate options',
    optionsHelp: 'Only alternatives found in your words are prefilled. Add or change them before confirming.',
    addOption: 'Add an option',
    removeOption: 'Remove this option',
    objectivesLabel: 'Objectives',
    constraintsLabel: 'Constraints',
    budgetLabel: 'Budget, if stated',
    deadlineLabel: 'Time limit, if stated',
    stakeholdersLabel: 'Stakeholders, if stated',
    uncertaintiesLabel: 'Uncertainties, if stated',
    missingTitle: 'Worth clarifying',
    committeeLabel: 'Suggested committee',
    provenanceStated: 'Found in your words',
    provenanceSuggested: 'Suggested interpretation',
    provenanceNeedsReview: 'Needs your input',
    provenanceConfirmed: 'Confirmed by you',
    confirmDisabled: 'Add a title and question; a single option needs another choice.',
    missingLabels: { title: 'Meeting title', question: 'Decision question', options: 'Candidate options', deadline: 'Time limit', budget: 'Budget (if relevant)' },
  },
  'zh-CN': {
    eyebrow: '开始前请确认',
    title: '根据你的表达整理出的初稿。',
    description: '这是透明的本地草稿，不是 AI 推理。保留合适的内容，修改不准确的部分，并由你确认最终问题。',
    transcriptTitle: '原始表达',
    returnToTalk: '返回继续表达',
    switchToStructured: '改用结构化设置',
    confirm: '确认并创建讨论室',
    titleLabel: '会议名称',
    questionLabel: '决策问题',
    backgroundLabel: '从原始文字保留的背景',
    optionsLabel: '候选方案',
    optionsHelp: '这里只预填你明确提到的方案。确认前可以新增或修改。',
    addOption: '新增方案',
    removeOption: '移除此方案',
    objectivesLabel: '目标',
    constraintsLabel: '限制条件',
    budgetLabel: '预算（如有提及）',
    deadlineLabel: '时间限制（如有提及）',
    stakeholdersLabel: '相关人士（如有提及）',
    uncertaintiesLabel: '不确定之处（如有提及）',
    missingTitle: '可以进一步确认',
    committeeLabel: '建议的委员会',
    provenanceStated: '原话中提到',
    provenanceSuggested: '建议的理解',
    provenanceNeedsReview: '需要你补充',
    provenanceConfirmed: '已由你确认',
    confirmDisabled: '请填写会议名称和决策问题；只有一个方案时请再添加一个。',
    missingLabels: { title: '会议名称', question: '决策问题', options: '候选方案', deadline: '时间限制', budget: '预算（如适用）' },
  },
  'zh-TW': {
    eyebrow: '開始前請確認',
    title: '根據你的表達整理出的初稿。',
    description: '這是透明的本機草稿，不是 AI 推理。保留合適的內容，修改不準確的部分，並由你確認最終問題。',
    transcriptTitle: '原始表達',
    returnToTalk: '返回繼續表達',
    switchToStructured: '改用結構化設定',
    confirm: '確認並建立討論室',
    titleLabel: '會議名稱',
    questionLabel: '決策問題',
    backgroundLabel: '從原始文字保留的背景',
    optionsLabel: '候選方案',
    optionsHelp: '這裡只預填你明確提到的方案。確認前可以新增或修改。',
    addOption: '新增方案',
    removeOption: '移除此方案',
    objectivesLabel: '目標',
    constraintsLabel: '限制條件',
    budgetLabel: '預算（如有提及）',
    deadlineLabel: '時間限制（如有提及）',
    stakeholdersLabel: '相關人士（如有提及）',
    uncertaintiesLabel: '不確定之處（如有提及）',
    missingTitle: '可以進一步確認',
    committeeLabel: '建議的委員會',
    provenanceStated: '原話中提到',
    provenanceSuggested: '建議的理解',
    provenanceNeedsReview: '需要你補充',
    provenanceConfirmed: '已由你確認',
    confirmDisabled: '請填寫會議名稱和決策問題；只有一個方案時請再新增一個。',
    missingLabels: { title: '會議名稱', question: '決策問題', options: '候選方案', deadline: '時間限制', budget: '預算（如適用）' },
  },
};

const templates: Record<AppLanguage, Array<{ value: string; label: string }>> = {
  en: [
    { value: 'standard', label: 'General decision' }, { value: 'research', label: 'Research review' },
    { value: 'career', label: 'Career development' }, { value: 'startup', label: 'Startup advisory' },
    { value: 'product', label: 'Product direction' }, { value: 'design', label: 'Design review' },
    { value: 'personal', label: 'Personal decision' },
  ],
  'zh-CN': [
    { value: 'standard', label: '通用决策' }, { value: 'research', label: '研究评审' },
    { value: 'career', label: '职业发展' }, { value: 'startup', label: '创业顾问' },
    { value: 'product', label: '产品方向' }, { value: 'design', label: '设计评审' },
    { value: 'personal', label: '个人决策' },
  ],
  'zh-TW': [
    { value: 'standard', label: '一般決策' }, { value: 'research', label: '研究審查' },
    { value: 'career', label: '職涯發展' }, { value: 'startup', label: '新創顧問' },
    { value: 'product', label: '產品方向' }, { value: 'design', label: '設計審查' },
    { value: 'personal', label: '個人決策' },
  ],
};

export const densityLabels: Record<AppLanguage, { label: string; compact: string; comfortable: string; large: string }> = {
  en: { label: 'Display density', compact: 'Compact', comfortable: 'Comfortable', large: 'Large' },
  'zh-CN': { label: '显示密度', compact: '紧凑', comfortable: '舒适', large: '大字' },
  'zh-TW': { label: '顯示密度', compact: '緊湊', comfortable: '舒適', large: '大字' },
};

export const reportLabels: Record<AppLanguage, {
  backRoom: string;
  backHistory: string;
  generatedDemo: string;
  votingPerspectives: string;
  optionsConsidered: string;
  roomSaw: string;
  areasAgreement: string;
  pointsTension: string;
  argumentsKeep: string;
  vote: string;
  votes: string;
  confidence: string;
  noOption: string;
  moderatorNote: string;
  minorityLead: string;
  evidenceMissing: string;
  decisionOwner: string;
  decisionOwnerNote: string;
  noAdvice: string;
  startAnother: string;
  exportQuestion: string;
  exportSummary: string;
  exportArguments: string;
  exportAgreements: string;
  exportDisagreements: string;
  exportMinority: string;
  exportRisks: string;
  exportNext: string;
  exportLimitations: string;
}> = {
  en: {
    backRoom: 'Back to room', backHistory: 'Back to history', generatedDemo: 'SIMULATED · LOCAL',
    votingPerspectives: 'voting perspectives', optionsConsidered: 'OPTIONS CONSIDERED', roomSaw: 'WHAT THE ROOM SAW',
    areasAgreement: 'Areas of agreement', pointsTension: 'Points of tension', argumentsKeep: 'Arguments worth keeping',
    vote: 'Committee vote', votes: 'votes', confidence: 'confidence', noOption: 'No option selected',
    moderatorNote: 'The moderator facilitates and does not vote. Abstentions are preserved.',
    minorityLead: 'Keep the dissent in view.', evidenceMissing: 'Evidence still missing',
    decisionOwner: 'You decide', decisionOwnerNote: 'This record surfaces perspectives. It does not make or automate your decision.',
    noAdvice: 'Perspective is not certainty. You remain the decision-maker.', startAnother: 'Start another room',
    exportQuestion: 'The question', exportSummary: 'The synthesis', exportArguments: 'Key arguments',
    exportAgreements: 'Agreements', exportDisagreements: 'Disagreements', exportMinority: 'Minority view',
    exportRisks: 'Risks and uncertainty', exportNext: 'Next steps', exportLimitations: 'What this is—and is not',
  },
  'zh-CN': {
    backRoom: '返回讨论室', backHistory: '返回会议记录', generatedDemo: '模拟生成 · 本地',
    votingPerspectives: '个投票视角', optionsConsidered: '候选方案', roomSaw: '讨论中的观点',
    areasAgreement: '共识部分', pointsTension: '分歧部分', argumentsKeep: '值得保留的论点',
    vote: '委员会投票', votes: '票', confidence: '信心', noOption: '未选择方案',
    moderatorNote: '主持人负责引导讨论，不参与投票。弃权记录会被保留。',
    minorityLead: '保留不同意见。', evidenceMissing: '仍缺少的证据',
    decisionOwner: '由你决定', decisionOwnerNote: '这份记录呈现不同观点，不会替你作出或自动执行决定。',
    noAdvice: '观点不等于确定性。最终决定权仍在你手中。', startAnother: '开始另一场讨论',
    exportQuestion: '决策问题', exportSummary: '综合意见', exportArguments: '关键论点',
    exportAgreements: '共识', exportDisagreements: '分歧', exportMinority: '少数意见',
    exportRisks: '风险与不确定性', exportNext: '下一步', exportLimitations: '说明与局限',
  },
  'zh-TW': {
    backRoom: '返回討論室', backHistory: '返回會議記錄', generatedDemo: '模擬產生 · 本機',
    votingPerspectives: '個投票觀點', optionsConsidered: '候選方案', roomSaw: '討論中的觀點',
    areasAgreement: '共識部分', pointsTension: '分歧部分', argumentsKeep: '值得保留的論點',
    vote: '委員會投票', votes: '票', confidence: '信心', noOption: '未選擇方案',
    moderatorNote: '主持人負責引導討論，不參與投票。棄權記錄會保留。',
    minorityLead: '保留不同意見。', evidenceMissing: '仍缺少的證據',
    decisionOwner: '由你決定', decisionOwnerNote: '這份記錄呈現不同觀點，不會替你做出或自動執行決定。',
    noAdvice: '觀點不等於確定性。最終決定權仍在你手中。', startAnother: '開始另一場討論',
    exportQuestion: '決策問題', exportSummary: '綜合意見', exportArguments: '關鍵論點',
    exportAgreements: '共識', exportDisagreements: '分歧', exportMinority: '少數意見',
    exportRisks: '風險與不確定性', exportNext: '下一步', exportLimitations: '說明與限制',
  },
};

export const v02Chrome: Record<AppLanguage, {
  workspaceLabel: string;
  roomLabel: string;
  reportLabel: string;
  reviewNav: string;
  sidebarCaption: string;
  privateLabel: string;
  savedLocalLabel: string;
  decisionOwnerLabel: string;
  storageVersionLabel: string;
  demoEngineLabel: string;
  demoUnavailable: string;
  demoDescription: string;
  noNetworkLabel: string;
  preferencesEyebrow: string;
  settingsDescription: string;
  localDataEyebrow: string;
  localDataTitle: string;
  localDataCopy: string;
  roomPrivacyTitle: string;
  roomPrivacyCopy: string;
  meetingRecordLabel: string;
  committeeProfileLabel: string;
  guidedModeDescription: string;
  focusedModeDescription: string;
  heroEyebrow: string;
  heroNote: string;
  heroIndex: string;
  artLabel: string;
  artSub: string;
  allTime: string;
  roomsLabel: string;
  recordedLabel: string;
  workspaceSection: string;
  startingPoint: string;
  sampleDescription: string;
  sampleTag: string;
  sampleOpen: string;
  footerLocal: string;
  footerHuman: string;
  justTalkNav: string;
  structuredNav: string;
  justTalkCardTitle: string;
  justTalkCardCopy: string;
  structuredCardTitle: string;
  structuredCardCopy: string;
  densityHelp: string;
  recognitionTitle: string;
  recognitionHelp: string;
  meetingMicStart: string;
  meetingMicStop: string;
  meetingMicUnsupported: string;
  meetingMicListening: string;
  meetingMicProcessing: string;
  meetingMicReady: string;
  missingLabels: Record<string, string>;
}> = {
  en: {
    workspaceLabel: 'Workspace',
    roomLabel: 'Meeting room',
    reportLabel: 'Decision report',
    reviewNav: 'Review decision brief',
    sidebarCaption: 'WORKSPACE',
    privateLabel: 'Private by default',
    savedLocalLabel: 'Saved on this device',
    decisionOwnerLabel: 'Decision maker',
    storageVersionLabel: 'V0.2 · browser storage',
    demoEngineLabel: 'DEMO ENGINE · LOCAL',
    demoUnavailable: 'Live AI is not configured in this prototype.',
    noNetworkLabel: 'NO APP NETWORK CALLS',
    demoDescription: 'Committee output is deterministic. DecisionBoard makes no model or API calls.',
    preferencesEyebrow: 'PREFERENCES',
    settingsDescription: 'Shape the room to fit how you think. Changes are saved on this device.',
    localDataEyebrow: 'LOCAL DATA',
    localDataTitle: 'Your rooms live here.',
    localDataCopy: "DecisionBoard stores meetings, reports, and preferences in this browser's local storage and sends none to its server. Optional speech recognition may use your browser's provider.",
    roomPrivacyTitle: 'Local by default',
    roomPrivacyCopy: 'The app makes no model calls; browser speech may use its provider.',
    meetingRecordLabel: 'meeting records',
    committeeProfileLabel: 'committee profiles',
    guidedModeDescription: 'Step-by-step stages with clear transitions.',
    focusedModeDescription: 'A focused room with fewer prompts.',
    heroEyebrow: 'A BETTER ROOM FOR HARD QUESTIONS',
    heroNote: 'Perspectives, not prescriptions. The final call is always yours.',
    heroIndex: 'DECIDE WITH PERSPECTIVE',
    artLabel: 'A considered decision',
    artSub: 'starts with better questions',
    allTime: 'ALL TIME',
    roomsLabel: 'ROOMS',
    recordedLabel: 'RECORDED',
    workspaceSection: 'YOUR WORKSPACE',
    startingPoint: 'A STARTING POINT',
    sampleDescription: 'Three completed, simulated rooms. See how a good disagreement can sharpen a decision.',
    sampleTag: 'EXAMPLE',
    sampleOpen: 'Open decision record',
    footerLocal: 'Local-first decision support',
    footerHuman: 'Simulated committee · Human decision owner',
    justTalkNav: 'Just Talk',
    structuredNav: 'Structured setup',
    justTalkCardTitle: 'Just Talk',
    justTalkCardCopy: 'Tell us what is on your mind. We will help shape it into a decision.',
    structuredCardTitle: 'Structured setup',
    structuredCardCopy: 'Set up your decision question, options, and committee yourself.',
    densityHelp: 'Choose text size and spacing for comfortable reading.',
    recognitionTitle: 'Speech recognition language',
    recognitionHelp: 'Choose the spoken language. It is separate from the output language.',
    meetingMicStart: 'Speak an intervention',
    meetingMicStop: 'Stop speaking',
    meetingMicUnsupported: 'Voice input unavailable; type your intervention instead.',
    meetingMicListening: 'Listening for your intervention…',
    meetingMicProcessing: 'Finishing recognized words…',
    meetingMicReady: 'Voice is optional. Review the text before sending it.',
    missingLabels: { title: 'Meeting title', question: 'Decision question', options: 'Candidate options', deadline: 'Time limit', budget: 'Budget' },
  },
  'zh-CN': {
    workspaceLabel: '工作区',
    roomLabel: '会议室',
    reportLabel: '决策报告',
    reviewNav: '检查决策简报',
    sidebarCaption: '工作区',
    privateLabel: '默认仅本地',
    savedLocalLabel: '保存在此设备',
    decisionOwnerLabel: '决策负责人',
    storageVersionLabel: 'V0.2 · 浏览器存储',
    demoEngineLabel: '本地模拟引擎',
    demoUnavailable: '此原型未启用实时 AI。',
    noNetworkLabel: '应用不发送网络请求',
    demoDescription: '委员会内容由确定性模拟生成。DecisionBoard 不调用模型或 API。',
    preferencesEyebrow: '偏好设置',
    settingsDescription: '按你的习惯调整讨论室。更改会保存在此设备上。',
    localDataEyebrow: '本地数据',
    localDataTitle: '你的讨论记录保存在这里。',
    localDataCopy: 'DecisionBoard 会将会议、报告和偏好保存在此浏览器的本地存储中，不会发送到其服务器。可选语音识别可能会使用浏览器的识别服务。',
    roomPrivacyTitle: '默认仅本地',
    roomPrivacyCopy: '应用不调用模型；浏览器语音识别可能使用其识别服务。',
    meetingRecordLabel: '条会议记录',
    committeeProfileLabel: '个委员会成员资料',
    guidedModeDescription: '分阶段进行，并清楚展示每个转场。',
    focusedModeDescription: '减少提示，专注于讨论室。',
    heroEyebrow: '为重要问题，开启更好的讨论室',
    heroNote: '提供不同视角，而不是替你做主。最终决定始终由你作出。',
    heroIndex: '多角度思考，再作决定',
    artLabel: '审慎的决定',
    artSub: '始于更好的问题',
    allTime: '累计',
    roomsLabel: '讨论室',
    recordedLabel: '已记录',
    workspaceSection: '你的工作区',
    startingPoint: '从示例开始',
    sampleDescription: '三个已完成的模拟讨论室。看看有建设性的分歧如何让决定更清晰。',
    sampleTag: '示例',
    sampleOpen: '打开决策记录',
    footerLocal: '本地优先的决策支持',
    footerHuman: '模拟委员会 · 由人作出最终决定',
    justTalkNav: '自然表达',
    structuredNav: '结构化设置',
    justTalkCardTitle: '自然表达',
    justTalkCardCopy: '说说你正在考虑什么，我们会帮你整理成一项决策。',
    structuredCardTitle: '结构化设置',
    structuredCardCopy: '手动设置决策问题、候选方案和委员会。',
    densityHelp: '调整文字大小和间距，让阅读更轻松。',
    recognitionTitle: '语音识别语言',
    recognitionHelp: '选择语音输入语言。它与系统输出语言分开设置。',
    meetingMicStart: '语音发言',
    meetingMicStop: '停止说话',
    meetingMicUnsupported: '当前无法使用语音输入；你仍可直接输入发言。',
    meetingMicListening: '正在聆听你的发言……',
    meetingMicProcessing: '正在整理识别到的文字……',
    meetingMicReady: '语音为可选功能。发送前请先检查文字。',
    missingLabels: { title: '会议名称', question: '决策问题', options: '候选方案', deadline: '时间限制', budget: '预算' },
  },
  'zh-TW': {
    workspaceLabel: '工作區',
    roomLabel: '會議室',
    reportLabel: '決策報告',
    reviewNav: '檢查決策簡報',
    sidebarCaption: '工作區',
    privateLabel: '預設僅本機',
    savedLocalLabel: '儲存在此裝置',
    decisionOwnerLabel: '決策負責人',
    storageVersionLabel: 'V0.2 · 瀏覽器儲存',
    demoEngineLabel: '本機模擬引擎',
    demoUnavailable: '此原型未啟用即時 AI。',
    noNetworkLabel: '應用程式不傳送網路請求',
    demoDescription: '委員會內容由確定性模擬產生。DecisionBoard 不呼叫模型或 API。',
    preferencesEyebrow: '偏好設定',
    settingsDescription: '依照你的習慣調整討論室。變更會儲存在此裝置上。',
    localDataEyebrow: '本機資料',
    localDataTitle: '你的討論記錄儲存在這裡。',
    localDataCopy: 'DecisionBoard 會將會議、報告和偏好儲存在此瀏覽器的本機儲存空間，不會傳送到其伺服器。選用語音辨識可能會使用瀏覽器的辨識服務。',
    roomPrivacyTitle: '預設僅本機',
    roomPrivacyCopy: '應用程式不呼叫模型；瀏覽器語音辨識可能使用其辨識服務。',
    meetingRecordLabel: '筆會議記錄',
    committeeProfileLabel: '位委員會成員資料',
    guidedModeDescription: '分階段進行，並清楚顯示每個轉場。',
    focusedModeDescription: '減少提示，專注於討論室。',
    heroEyebrow: '為重要問題，開啟更好的討論室',
    heroNote: '提供不同觀點，而不是替你做主。最終決定始終由你做出。',
    heroIndex: '多角度思考，再做決定',
    artLabel: '審慎的決定',
    artSub: '始於更好的問題',
    allTime: '累計',
    roomsLabel: '討論室',
    recordedLabel: '已記錄',
    workspaceSection: '你的工作區',
    startingPoint: '從範例開始',
    sampleDescription: '三個已完成的模擬討論室。看看有建設性的分歧如何讓決定更清晰。',
    sampleTag: '範例',
    sampleOpen: '開啟決策記錄',
    footerLocal: '本機優先的決策支援',
    footerHuman: '模擬委員會 · 由人做出最終決定',
    justTalkNav: '自然表達',
    structuredNav: '結構化設定',
    justTalkCardTitle: '自然表達',
    justTalkCardCopy: '說說你正在考慮什麼，我們會協助整理成一項決策。',
    structuredCardTitle: '結構化設定',
    structuredCardCopy: '手動設定決策問題、候選方案和委員會。',
    densityHelp: '調整文字大小和間距，讓閱讀更輕鬆。',
    recognitionTitle: '語音辨識語言',
    recognitionHelp: '選擇語音輸入語言。它與系統輸出語言分開設定。',
    meetingMicStart: '語音發言',
    meetingMicStop: '停止說話',
    meetingMicUnsupported: '目前無法使用語音輸入；你仍可直接輸入發言。',
    meetingMicListening: '正在聆聽你的發言……',
    meetingMicProcessing: '正在整理辨識到的文字……',
    meetingMicReady: '語音為選用功能。傳送前請先檢查文字。',
    missingLabels: { title: '會議名稱', question: '決策問題', options: '候選方案', deadline: '時間限制', budget: '預算' },
  },
};

export function justTalkCopy(language: AppLanguage): JustTalkCopy {
  return justTalk[language];
}

export function briefReviewCopy(language: AppLanguage): DecisionBriefReviewCopy {
  return { ...review[language], templateOptions: templates[language] };
}

export function recognitionLocaleOptions(language: AppLanguage): Array<{ value: RecognitionLocale; label: string }> {
  if (language === 'zh-CN') return [
    { value: 'en-US', label: '英语' },
    { value: 'zh-CN', label: '普通话' },
    { value: 'yue-Hant-HK', label: '粤语' },
  ];
  if (language === 'zh-TW') return [
    { value: 'en-US', label: '英語' },
    { value: 'zh-CN', label: '國語' },
    { value: 'yue-Hant-HK', label: '廣東話' },
  ];
  return [
    { value: 'en-US', label: 'English' },
    { value: 'zh-CN', label: 'Mandarin Chinese' },
    { value: 'yue-Hant-HK', label: 'Cantonese' },
  ];
}

export function outputLanguageLabel(language: AppLanguage) {
  return language === 'zh-CN' ? '简体中文' : language === 'zh-TW' ? '繁體中文' : 'English';
}

export function speechStatusMessage(language: AppLanguage, status: string) {
  const keys: Record<string, keyof JustTalkCopy> = {
    ready: 'statusReady',
    listening: 'statusListening',
    processing: 'statusProcessing',
    stopped: 'statusStopped',
    interrupted: 'statusInterrupted',
    permissionDenied: 'statusPermissionDenied',
    unavailable: 'statusUnavailable',
    error: 'statusError',
  };
  return justTalk[language][keys[status] ?? 'statusReady'];
}
