import assert from 'node:assert/strict';
import test from 'node:test';
import { extractLocalDraft } from './local-draft.ts';

test('preserves the transcript and marks inferred question and title as suggestions', () => {
  const transcript = 'I am not sure whether I should continue applying for a PhD or start focusing on finding a job. But I also need to think about my career. Maybe I should budget around HK$6,000 for the next semester.';
  const draft = extractLocalDraft(transcript, 'en');

  assert.equal(draft.background.value, transcript);
  assert.equal(draft.title.provenance, 'suggested');
  assert.equal(draft.question.provenance, 'suggested');
  assert.match(draft.question.value, /Should I choose/);
  assert.deepEqual(draft.options.map(option => [option.value, option.provenance]), [
    ['continue applying for a PhD', 'stated'],
    ['start focusing on finding a job', 'stated'],
  ]);
  assert.equal(draft.budget.value, 'HK$6,000');
  assert.equal(draft.deadline.value, 'next semester');
  assert.equal(draft.recommendedTemplate, 'career');
});

test('does not invent options or a decision question when neither was stated', () => {
  const draft = extractLocalDraft('I am thinking about an important change.', 'en');

  assert.deepEqual(draft.options, []);
  assert.equal(draft.question.value, '');
  assert.ok(draft.missingInformation.includes('options'));
  assert.ok(draft.missingInformation.includes('question'));
});

test('extracts explicit Simplified Chinese question and alternatives', () => {
  const draft = extractLocalDraft('问题：我应该选择在香港工作还是在深圳工作？\n预算：每月 20,000 港元', 'zh-CN');

  assert.equal(draft.question.provenance, 'stated');
  assert.equal(draft.options.length, 2);
  assert.equal(draft.recommendedTemplate, 'career');
});

test('recognizes Traditional Chinese alternatives without changing their wording', () => {
  const draft = extractLocalDraft('我在香港工作還是在深圳工作？', 'zh-TW');

  assert.equal(draft.options.length, 2);
  assert.match(draft.options[0].value, /香港工作/);
  assert.match(draft.options[1].value, /深圳工作/);
});
