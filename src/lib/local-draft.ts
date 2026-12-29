import type { AppLanguage, DecisionBrief, DraftValue } from './model';

const stated = (value = ''): DraftValue => ({ value, provenance: value ? 'stated' : 'needs-review' });
const suggested = (value = ''): DraftValue => ({ value, provenance: value ? 'suggested' : 'needs-review' });
const clean = (value: string) => value.trim().replace(/^[-•*]\s*/, '').replace(/[.!?。？！；;，,]+$/, '').trim();

function firstSentence(text: string) {
  return text.split(/(?<=[.!?。？！])\s*|[\r\n]+/u).map(clean).find(Boolean) ?? '';
}

function firstLabeled(text: string, names: string) {
  const match = text.match(new RegExp(`(?:^|[\\n。；;])\\s*(?:${names})\\s*[:：-]\\s*([^\\n。；;]+)`, 'i'));
  return match ? clean(match[1]) : '';
}

function explicitLines(text: string, pattern: RegExp) {
  return text.split(/[\r\n]+|(?<=[。！？.!?])\s*/u).map(clean).filter(line => line && pattern.test(line));
}

function findOptions(text: string) {
  const listLines = text.split(/\r?\n/).map(line => line.trim()).filter(line => /^[-•*]\s+/.test(line)).map(clean);
  if (listLines.length >= 2) return listLines.slice(0, 6);

  const patterns = [
    /(?:between|choose between)\s+(.+?)\s+(?:and|or)\s+(.+?)(?=[,.;!?]|$)/i,
    /whether\s+(?:i\s+should\s+)?(.+?)\s+or\s+(.+?)(?=[,.;!?]|$)/i,
    /(.+?)\s+vs\.?\s+(.+?)(?=[,.;!?]|$)/i,
    /(?:在|是否在|要不要)\s*(.+?)\s*(?:还是|還是|或是|或|與|和)\s*(.+?)(?=[，。！？；;,.!?]|$)/u,
    /(.+?)\s*(?:还是|還是|對比|对比|vs\.?)\s*(.+?)(?=[，。！？；;,.!?]|$)/u,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const options = match.slice(1, 3).map(value => clean(value.replace(/^(?:i should|to)\s+/i, ''))).filter(Boolean);
      if (options.length === 2) return options;
    }
  }
  return [];
}

function inferredQuestion(text: string, options: string[], language: AppLanguage) {
  const explicit = firstLabeled(text, 'decision question|question|问题|問題|決策問題');
  if (explicit) return stated(explicit);
  const question = text.match(/[^?？]*[?？]/u)?.[0]?.trim();
  if (question) return stated(question);
  if (options.length === 2) {
    if (language === 'zh-CN') return suggested(`我应该选择“${options[0]}”还是“${options[1]}”？`);
    if (language === 'zh-TW') return suggested(`我應該選擇「${options[0]}」還是「${options[1]}」？`);
    return suggested(`Should I choose “${options[0]}” or “${options[1]}”?`);
  }
  return stated();
}

function findTemplate(text: string) {
  const lower = text.toLowerCase();
  if (/career|job|employment|職涯|职业|工作|求職|求职/u.test(lower)) return 'career';
  if (/phd|research|university|研究|博士|學術|学术/u.test(lower)) return 'research';
  if (/startup|start-up|business|company|市場|市场|创业|創業/u.test(lower)) return 'startup';
  if (/design|interface|accessibility|設計|设计|無障礙|无障碍/u.test(lower)) return 'design';
  if (/product|feature|roadmap|產品|产品|功能/u.test(lower)) return 'product';
  if (/family|health|relationship|personal|家庭|健康|關係|关系/u.test(lower)) return 'personal';
  return 'standard';
}

export function extractLocalDraft(transcript: string, language: AppLanguage): DecisionBrief {
  const text = transcript.trim();
  const options = findOptions(text);
  const explicitTitle = firstLabeled(text, 'title|meeting name|标题|標題|會議名稱|会议名称');
  const first = firstSentence(text);
  const titleText = explicitTitle || (first.length > 72 ? `${first.slice(0, 69).trim()}…` : first);
  const budgetMatch = text.match(/(?:HK\$|US\$|[$€£¥￥])\s?\d[\d,.]*(?:\s?(?:k|m|million|thousand|萬|万|千))?/i)
    ?? text.match(/(?:budget|spend|cost|预算|預算|經費|費用)[^。\n；;]*[:：]?\s*([^。\n；;]+)/i);
  const deadlineMatch = text.match(/(?:by|within|before|deadline|next\s+(?:week|month|semester|quarter|year)|in\s+\d+\s+(?:days?|weeks?|months?|years?)|截至|之前|期限|下(?:週|周|個月|个月|學期|学期|年))[^。\n；;]*/i)
    ?? text.match(/\b(?:20\d{2}[-/年]\d{1,2}(?:[-/月]\d{1,2}日?)?)\b/);
  const objectiveLines = explicitLines(text, /\b(?:goal|objective|priority|prioritize|want to|希望|目標|目标|優先|优先)\b/iu);
  const constraintLines = explicitLines(text, /\b(?:must|cannot|can't|limited|constraint|no more than|only have|需要|必须|必須|不能|有限|限制|受限)\b/iu);
  const stakeholderLines = explicitLines(text, /\b(?:stakeholders?|people involved|affected people|decision makers?)\b|相關人士|相关人士|受影響的人|受影响的人/u);
  const uncertaintyLines = explicitLines(text, /\b(?:not sure|uncertain|uncertainty|don't know|do not know|unsure|unclear|missing information)\b|不確定|不确定|不清楚|還不知道|还不知道|資訊不足|信息不足/u);
  const missingInformation = [
    !titleText ? 'title' : '',
    !inferredQuestion(text, options, language).value ? 'question' : '',
    !options.length ? 'options' : '',
    !deadlineMatch ? 'deadline' : '',
    !budgetMatch ? 'budget' : '',
  ].filter(Boolean);

  return {
    transcript: text,
    title: explicitTitle ? stated(explicitTitle) : suggested(titleText),
    question: inferredQuestion(text, options, language),
    background: stated(text),
    options: options.map(value => stated(value)),
    objectives: objectiveLines.map(value => stated(value)),
    constraints: constraintLines.map(value => stated(value)),
    budget: stated(clean(budgetMatch?.[0] ?? '')),
    deadline: stated(clean(deadlineMatch?.[0] ?? '')),
    stakeholders: stakeholderLines.map(value => stated(value)),
    uncertainties: uncertaintyLines.map(value => stated(value)),
    missingInformation,
    recommendedTemplate: findTemplate(text),
  };
}
