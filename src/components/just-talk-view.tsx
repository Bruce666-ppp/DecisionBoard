import { ArrowRight, CircleAlert, Clock3, Mic, ShieldCheck, Sparkles, Square, Trash2 } from 'lucide-react';
import type { SpeechState } from '../lib/model';
import './just-talk-view.css';

export type RecognitionLocale = 'en-US' | 'zh-CN' | 'yue-Hant-HK';
export type { SpeechState } from '../lib/model';

export type JustTalkCopy = {
  eyebrow: string;
  title: string;
  description: string;
  transcriptLabel: string;
  transcriptHelp: string;
  transcriptPlaceholder: string;
  voiceTitle: string;
  voiceHelp: string;
  record: string;
  stop: string;
  continue: string;
  clear: string;
  organize: string;
  recognitionLanguage: string;
  outputLanguage: string;
  privacyTitle: string;
  privacyCopy: string;
  browserNote: string;
  transcriptEmpty: string;
  noOutline: string;
  characterCount: string;
  statusReady: string;
  statusListening: string;
  statusProcessing: string;
  statusStopped: string;
  statusInterrupted: string;
  statusPermissionDenied: string;
  statusUnavailable: string;
  statusError: string;
  stateReady: string;
  stateListening: string;
  stateProcessing: string;
  stateStopped: string;
  stateInterrupted: string;
  statePermissionDenied: string;
  stateUnavailable: string;
  stateError: string;
};

export type JustTalkViewProps = {
  copy: JustTalkCopy;
  transcript: string;
  onTranscriptChange(value: string): void;
  speechState: SpeechState;
  statusMessage: string;
  durationSeconds: number;
  recognitionLocale: RecognitionLocale;
  localeOptions: Array<{ value: RecognitionLocale; label: string }>;
  outputLanguage: string;
  onRecognitionLocaleChange(locale: RecognitionLocale): void;
  onStart(): void;
  onStop(): void;
  onContinue(): void;
  onClear(): void;
  onOrganize(): void;
  canOrganize: boolean;
};

function formatDuration(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

export function JustTalkView({
  copy,
  transcript,
  onTranscriptChange,
  speechState,
  statusMessage,
  durationSeconds,
  recognitionLocale,
  localeOptions,
  outputLanguage,
  onRecognitionLocaleChange,
  onStart,
  onStop,
  onContinue,
  onClear,
  onOrganize,
  canOrganize,
}: JustTalkViewProps) {
  const isListening = speechState === 'listening';
  const isProcessing = speechState === 'processing';
  const cannotStart = speechState === 'permissionDenied' || speechState === 'unavailable';
  const hasTranscript = transcript.trim().length > 0;
  const showDuration = isListening || durationSeconds > 0;
  const statusText = statusMessage;
  const statusTitles: Record<SpeechState, string> = {
    ready: copy.stateReady,
    listening: copy.stateListening,
    processing: copy.stateProcessing,
    stopped: copy.stateStopped,
    interrupted: copy.stateInterrupted,
    permissionDenied: copy.statePermissionDenied,
    unavailable: copy.stateUnavailable,
    error: copy.stateError,
  };

  return (
    <div className="just-talk" data-testid="workspace-just-talk">
      <header className="just-talk-heading">
        <div className="jt-eyebrow"><span className="jt-eyebrow-mark" aria-hidden="true" />{copy.eyebrow}</div>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
      </header>

      <div className="jt-layout">
        <section className="jt-main-column" aria-label={copy.transcriptLabel}>
          <div className="jt-transcript-card">
            <div className="jt-transcript-top">
              <div className="jt-field-title">
                <span className="jt-step" aria-hidden="true">01</span>
                <div>
                  <label htmlFor="just-talk-transcript">{copy.transcriptLabel}</label>
                  <p id="just-talk-transcript-help">{copy.transcriptHelp}</p>
                </div>
              </div>
              <span className="jt-freeform-tag"><span aria-hidden="true" />{copy.noOutline}</span>
            </div>

            <textarea
              id="just-talk-transcript"
              className="jt-transcript"
              data-testid="input-just-talk-transcript"
              value={transcript}
              onChange={(event) => onTranscriptChange(event.currentTarget.value)}
              placeholder={copy.transcriptPlaceholder}
              aria-describedby="just-talk-transcript-help just-talk-empty-note"
              spellCheck
            />

            <div className="jt-transcript-footer">
              <span id="just-talk-empty-note" className={hasTranscript ? 'jt-empty-note jt-empty-note-hidden' : 'jt-empty-note'} data-testid="text-transcript-empty">
                {hasTranscript ? '' : copy.transcriptEmpty}
              </span>
              <span className="jt-character-count" data-testid="text-transcript-length">{transcript.length.toLocaleString()} {copy.characterCount}</span>
            </div>
          </div>

          <div className="jt-actions">
            <button
              className="jt-button jt-button-primary jt-organize"
              type="button"
              onClick={onOrganize}
              disabled={!canOrganize || !hasTranscript}
              data-testid="button-organize-thoughts"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{copy.organize}</span>
              <ArrowRight className="jt-button-trail" size={15} aria-hidden="true" />
            </button>
            <div className="jt-secondary-actions">
              <button
                className="jt-button jt-button-quiet jt-clear"
                type="button"
                onClick={onClear}
                disabled={!hasTranscript && speechState === 'ready'}
                data-testid="button-clear-transcript"
              >
                <Trash2 size={14} aria-hidden="true" />
                {copy.clear}
              </button>
            </div>
          </div>
        </section>

        <aside className="jt-side-column">
          <section className={`jt-voice-card ${isListening ? 'is-listening' : ''}`} aria-labelledby="jt-voice-title">
            <div className="jt-voice-head">
              <span className="jt-step" aria-hidden="true">02</span>
              <div>
                <h2 id="jt-voice-title">{copy.voiceTitle}</h2>
                <p>{copy.voiceHelp}</p>
              </div>
            </div>

            <div className="jt-recognition-status" data-testid="status-speech-recognition" role="status" aria-live="polite" aria-atomic="true">
              <span className={`jt-status-dot jt-status-${speechState}`} aria-hidden="true" />
            <span className="jt-status-label" data-testid="text-speech-state">{statusTitles[speechState]}</span>
              {showDuration && (
                <span className="jt-duration" data-testid="text-recording-duration">
                  <Clock3 size={13} aria-hidden="true" />
                  <time>{formatDuration(durationSeconds)}</time>
                </span>
              )}
            </div>
            <p className="jt-status-message" data-testid="text-speech-status">{statusText}</p>

            <div className="jt-mic-stage">
              <span className="jt-mic-orbit jt-mic-orbit-one" aria-hidden="true" />
              <span className="jt-mic-orbit jt-mic-orbit-two" aria-hidden="true" />
              <span className="jt-mic-core">
                <Mic size={23} strokeWidth={1.7} aria-hidden="true" />
              </span>
            </div>

            {isListening ? (
              <button className="jt-button jt-button-stop" type="button" onClick={onStop} data-testid="button-stop-recording">
                <Square size={13} fill="currentColor" aria-hidden="true" />
                {copy.stop}
              </button>
            ) : isProcessing ? (
              <button className="jt-button jt-button-record" type="button" disabled aria-live="polite" data-testid="button-processing-recording">
                <Clock3 size={15} aria-hidden="true" />
                {copy.statusProcessing}
              </button>
            ) : speechState === 'stopped' || speechState === 'interrupted' || speechState === 'error' ? (
              <button
                className="jt-button jt-button-record"
                type="button"
                onClick={onContinue}
                data-testid="button-continue-recording"
              >
                <Mic size={15} aria-hidden="true" />
                {copy.continue}
              </button>
            ) : (
              <button
                className="jt-button jt-button-record"
                type="button"
                onClick={onStart}
                 disabled={cannotStart}
                data-testid="button-start-recording"
              >
                <Mic size={15} aria-hidden="true" />
                {copy.record}
              </button>
            )}

            <p className="jt-browser-note" data-testid="text-browser-note">
              <CircleAlert size={14} aria-hidden="true" />
              <span>{copy.browserNote}</span>
            </p>
          </section>

          <section className="jt-language-card" aria-label={copy.outputLanguage}>
            <div className="jt-language-row">
              <label htmlFor="just-talk-recognition-locale">{copy.recognitionLanguage}</label>
              <select
                id="just-talk-recognition-locale"
                value={recognitionLocale}
                disabled={isListening || isProcessing}
                onChange={(event) => onRecognitionLocaleChange(event.currentTarget.value as RecognitionLocale)}
                data-testid="select-recognition-language"
              >
                {localeOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="jt-language-output">
              <span>{copy.outputLanguage}</span>
              <strong data-testid="text-output-language">{outputLanguage}</strong>
            </div>
          </section>

          <section className="jt-privacy-card">
            <span className="jt-privacy-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
            <div>
              <h2>{copy.privacyTitle}</h2>
              <p>{copy.privacyCopy}</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default JustTalkView;
