import { ArrowLeft, ArrowRight, Check, Plus, X } from 'lucide-react';
import type { DecisionBrief, DraftProvenance, DraftValue } from '../lib/model';
import './decision-brief-review.css';

export type DecisionBriefReviewCopy = {
  eyebrow: string;
  title: string;
  description: string;
  transcriptTitle: string;
  returnToTalk: string;
  switchToStructured: string;
  confirm: string;
  titleLabel: string;
  questionLabel: string;
  backgroundLabel: string;
  optionsLabel: string;
  optionsHelp: string;
  addOption: string;
  removeOption: string;
  objectivesLabel: string;
  constraintsLabel: string;
  budgetLabel: string;
  deadlineLabel: string;
  stakeholdersLabel: string;
  uncertaintiesLabel: string;
  missingTitle: string;
  committeeLabel: string;
  provenanceStated: string;
  provenanceSuggested: string;
  provenanceNeedsReview: string;
  provenanceConfirmed: string;
  confirmDisabled: string;
  missingLabels: Record<string, string>;
  templateOptions: Array<{ value: string; label: string }>;
};

export type DecisionBriefReviewProps = {
  copy: DecisionBriefReviewCopy;
  brief: DecisionBrief;
  onChange(next: DecisionBrief): void;
  onBack(): void;
  onStructuredSetup(): void;
  onConfirm(): void;
};

const provenanceText = (provenance: DraftProvenance, copy: DecisionBriefReviewCopy) => {
  switch (provenance) {
    case 'stated': return copy.provenanceStated;
    case 'suggested': return copy.provenanceSuggested;
    case 'needs-review': return copy.provenanceNeedsReview;
    case 'user-confirmed': return copy.provenanceConfirmed;
  }
};

type DraftField = 'title' | 'question' | 'background' | 'budget' | 'deadline';
type ListField = 'objectives' | 'constraints' | 'stakeholders' | 'uncertainties';

function ProvenanceBadge({ value, copy, testId }: { value: DraftValue; copy: DecisionBriefReviewCopy; testId: string }) {
  return (
    <span className={`dbr-provenance dbr-provenance-${value.provenance}`} data-testid={testId}>
      {provenanceText(value.provenance, copy)}
    </span>
  );
}

export function DecisionBriefReview({ copy, brief, onChange, onBack, onStructuredSetup, onConfirm }: DecisionBriefReviewProps) {
  const canConfirm = Boolean(brief.title.value.trim() && brief.question.value.trim()
    && brief.options.length !== 1 && brief.options.every(option => option.value.trim()));
  const saveBrief = (next: DecisionBrief) => {
    const required: Array<[string, boolean]> = [
      ['title', !next.title.value.trim()],
      ['question', !next.question.value.trim()],
      ['options', next.options.filter(option => option.value.trim()).length < 2],
      ['deadline', !next.deadline.value.trim()],
      ['budget', !next.budget.value.trim()],
    ];
    const relevantKeys = new Set([...next.missingInformation, ...required.map(([key]) => key)]);
    next.missingInformation = required.filter(([key, missing]) => relevantKeys.has(key) && missing).map(([key]) => key);
    onChange(next);
  };

  const updateField = (field: DraftField, value: string) => {
    saveBrief({ ...brief, [field]: { ...brief[field], value, provenance: value.trim() ? 'user-confirmed' : 'needs-review' } });
  };

  const updateListField = (field: ListField, value: string) => {
    saveBrief({
      ...brief,
      [field]: value.split('\n').filter(entry => entry.trim()).map((entry) => ({
        value: entry,
        provenance: 'user-confirmed' as const,
      })),
    });
  };

  const updateOption = (index: number, value: string) => {
    const options = brief.options.map((option, optionIndex) => optionIndex === index
      ? { ...option, value, provenance: value.trim() ? 'user-confirmed' as const : 'needs-review' as const }
      : option);
    saveBrief({ ...brief, options });
  };

  const addOption = () => {
    saveBrief({ ...brief, options: [...brief.options, { value: '', provenance: 'needs-review' }] });
  };

  const removeOption = (index: number) => {
    saveBrief({ ...brief, options: brief.options.filter((_, optionIndex) => optionIndex !== index) });
  };

  const updateTemplate = (recommendedTemplate: string) => saveBrief({ ...brief, recommendedTemplate });

  const listProvenance = (items: DraftValue[]): DraftProvenance => {
    if (items.some((item) => item.provenance === 'needs-review')) return 'needs-review';
    if (items.some((item) => item.provenance === 'suggested')) return 'suggested';
    if (items.some((item) => item.provenance === 'user-confirmed')) return 'user-confirmed';
    return 'stated';
  };

  const listField = (field: ListField, label: string) => (
    <div className="dbr-field dbr-field-list" key={field}>
      <div className="dbr-label-line">
        <label htmlFor={`dbr-${field}`}>{label}</label>
        <span className={`dbr-list-provenance dbr-provenance-${listProvenance(brief[field])}`} data-testid={`badge-list-provenance-${field}`}>
          {provenanceText(listProvenance(brief[field]), copy)}
        </span>
      </div>
      <textarea
        id={`dbr-${field}`}
        data-testid={`input-brief-${field}`}
        value={brief[field].map((item) => item.value).join('\n')}
        onChange={(event) => updateListField(field, event.currentTarget.value)}
        rows={3}
      />
    </div>
  );

  const scalarField = (field: DraftField, label: string, multiline = false) => {
    const fieldValue = brief[field];
    return (
      <div className="dbr-field" key={field}>
        <div className="dbr-label-line">
          <label htmlFor={`dbr-${field}`}>{label}</label>
          <ProvenanceBadge value={fieldValue} copy={copy} testId={`badge-provenance-${field}`} />
        </div>
        {multiline ? (
          <textarea
            id={`dbr-${field}`}
            data-testid={`input-brief-${field}`}
            value={fieldValue.value}
            onChange={(event) => updateField(field, event.currentTarget.value)}
            rows={4}
          />
        ) : (
          <input
            id={`dbr-${field}`}
            data-testid={`input-brief-${field}`}
            value={fieldValue.value}
            onChange={(event) => updateField(field, event.currentTarget.value)}
          />
        )}
      </div>
    );
  };

  return (
    <main className="decision-brief-review" data-testid="workspace-brief-review">
      <header className="dbr-header">
        <div className="dbr-eyebrow"><span aria-hidden="true" />{copy.eyebrow}</div>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
      </header>

      <div className="dbr-toolbar">
        <button type="button" className="dbr-text-button" onClick={onBack} data-testid="button-return-to-talk">
          <ArrowLeft size={15} aria-hidden="true" />
          {copy.returnToTalk}
        </button>
        <button type="button" className="dbr-text-button" onClick={onStructuredSetup} data-testid="button-switch-structured">
          {copy.switchToStructured}
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="dbr-layout">
        <section className="dbr-form-card" aria-label={copy.title}>
          <div className="dbr-form-top">
            <div className="dbr-form-heading">
              <h2>{copy.title}</h2>
              <p>{copy.description}</p>
            </div>
            <label className="dbr-template">
              <span>{copy.committeeLabel}</span>
              <select
                value={brief.recommendedTemplate}
                onChange={(event) => updateTemplate(event.currentTarget.value)}
                data-testid="select-recommended-template"
              >
                {copy.templateOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="dbr-fields">
            {scalarField('title', copy.titleLabel)}
            {scalarField('question', copy.questionLabel, true)}
            {scalarField('background', copy.backgroundLabel, true)}

            <section className="dbr-options-field" aria-labelledby="dbr-options-heading">
              <div className="dbr-label-line dbr-options-heading">
                <div>
                  <h3 id="dbr-options-heading">{copy.optionsLabel}</h3>
                  <p>{copy.optionsHelp}</p>
                </div>
                <span className={`dbr-option-provenance dbr-provenance-${listProvenance(brief.options)}`} data-testid="badge-options-provenance">
                  {provenanceText(listProvenance(brief.options), copy)}
                </span>
              </div>
              <div className="dbr-option-list">
                {brief.options.map((option, index) => (
                  <div className="dbr-option-row" key={`option-${index}`}>
                    <span className="dbr-option-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <input
                      aria-label={`${copy.optionsLabel} ${index + 1}`}
                      data-testid={`input-brief-option-${index}`}
                      value={option.value}
                      onChange={(event) => updateOption(index, event.currentTarget.value)}
                    />
                    <ProvenanceBadge value={option} copy={copy} testId={`badge-provenance-option-${index}`} />
                    <button
                      className="dbr-remove-option"
                      type="button"
                      aria-label={copy.removeOption}
                      onClick={() => removeOption(index)}
                      data-testid={`button-remove-option-${index}`}
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
              <button className="dbr-add-option" type="button" onClick={addOption} data-testid="button-add-option">
                <Plus size={14} aria-hidden="true" />
                {copy.addOption}
              </button>
            </section>

            <div className="dbr-field-grid">
              {listField('objectives', copy.objectivesLabel)}
              {listField('constraints', copy.constraintsLabel)}
              {scalarField('budget', copy.budgetLabel)}
              {scalarField('deadline', copy.deadlineLabel)}
              {listField('stakeholders', copy.stakeholdersLabel)}
              {listField('uncertainties', copy.uncertaintiesLabel)}
            </div>
          </div>

          <footer className="dbr-form-footer">
            {!canConfirm && <p className="dbr-confirm-hint" data-testid="text-confirm-brief-hint">{copy.confirmDisabled}</p>}
            <button type="button" className="dbr-confirm-button" onClick={onConfirm} disabled={!canConfirm} data-testid="button-confirm-brief">
              <Check size={15} aria-hidden="true" />
              {copy.confirm}
            </button>
          </footer>
        </section>

        <aside className="dbr-aside">
          <section className="dbr-transcript-card">
            <div className="dbr-aside-title">
              <h2>{copy.transcriptTitle}</h2>
              <span className="dbr-original-mark" data-testid="badge-original-transcript">{copy.provenanceStated}</span>
            </div>
            <blockquote data-testid="text-original-transcript">{brief.transcript}</blockquote>
          </section>

          <section className="dbr-missing-card" aria-labelledby="dbr-missing-title">
            <h2 id="dbr-missing-title">{copy.missingTitle}</h2>
            {brief.missingInformation.length > 0 ? (
              <ul>
                  {brief.missingInformation.map((item, index) => (
                  <li key={`${item}-${index}`} data-testid={`text-missing-information-${index}`}>{copy.missingLabels[item] ?? item}</li>
                ))}
              </ul>
            ) : null}
          </section>

        </aside>
      </div>
    </main>
  );
}

export default DecisionBriefReview;
