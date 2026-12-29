import { useCallback, useEffect, useRef, useState } from 'react';
import type { RecognitionLocale, SpeechState } from './model';

type AlternativeLike = { transcript: string };
type ResultLike = ArrayLike<AlternativeLike> & { isFinal: boolean };
type ResultEventLike = Event & { resultIndex: number; results: ArrayLike<ResultLike> };
type ErrorEventLike = Event & { error?: string };
type RecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: ResultEventLike) => void) | null;
  onerror: ((event: ErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => RecognitionLike;
  webkitSpeechRecognition?: new () => RecognitionLike;
};

function appendText(base: string, addition: string) {
  const next = addition.trim();
  if (!next) return base;
  if (!base) return next;
  return `${base}${/\s$/.test(base) ? '' : ' '}${next}`;
}

export function useSpeechRecognition(locale: RecognitionLocale, initialTranscript = '') {
  const [transcript, setTranscriptState] = useState(initialTranscript);
  const [speechState, setSpeechState] = useState<SpeechState>('ready');
  const [durationSeconds, setDurationSeconds] = useState(0);
  const transcriptRef = useRef(initialTranscript);
  const committedRef = useRef(initialTranscript);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const statusRef = useRef<SpeechState>('ready');
  const acceptedResultsRef = useRef<Set<number>>(new Set());
  const interimRef = useRef('');
  const userStoppedRef = useRef(false);

  const updateStatus = useCallback((next: SpeechState) => {
    statusRef.current = next;
    setSpeechState(next);
  }, []);

  const setTranscript = useCallback((value: string) => {
    transcriptRef.current = value;
    committedRef.current = value;
    interimRef.current = '';
    setTranscriptState(value);
  }, []);

  const supported = typeof window !== 'undefined'
    && Boolean((window as SpeechWindow).SpeechRecognition || (window as SpeechWindow).webkitSpeechRecognition);

  const start = useCallback(() => {
    if (recognitionRef.current) return;
    const Recognition = (window as SpeechWindow).SpeechRecognition || (window as SpeechWindow).webkitSpeechRecognition;
    if (!Recognition) {
      updateStatus('unavailable');
      return;
    }

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = locale;
    acceptedResultsRef.current = new Set();
    committedRef.current = transcriptRef.current;
    interimRef.current = '';
    userStoppedRef.current = false;
    recognition.onresult = event => {
      let interim = '';
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const text = result?.[0]?.transcript ?? '';
        if (!text.trim()) continue;
        if (result.isFinal) {
          if (!acceptedResultsRef.current.has(index)) {
            committedRef.current = appendText(committedRef.current, text);
            acceptedResultsRef.current.add(index);
          }
        } else {
          interim += text;
        }
      }
      interimRef.current = interim;
      const visible = appendText(committedRef.current, interim);
      transcriptRef.current = visible;
      setTranscriptState(visible);
    };
    recognition.onerror = event => {
      const error = event.error ?? 'unknown';
      if (error === 'not-allowed' || error === 'service-not-allowed') updateStatus('permissionDenied');
      else if (error === 'no-speech' || error === 'aborted') updateStatus('interrupted');
      else updateStatus('error');
      recognitionRef.current = null;
      interimRef.current = '';
      transcriptRef.current = committedRef.current;
      setTranscriptState(committedRef.current);
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      interimRef.current = '';
      transcriptRef.current = committedRef.current;
      setTranscriptState(committedRef.current);
      if (statusRef.current === 'listening' || statusRef.current === 'processing') {
        updateStatus(userStoppedRef.current ? 'stopped' : 'interrupted');
      }
    };

    recognitionRef.current = recognition;
    updateStatus('listening');
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      updateStatus('error');
    }
  }, [locale, updateStatus]);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    userStoppedRef.current = true;
    updateStatus('processing');
    try { recognition.stop(); } catch { recognition.abort(); }
  }, [updateStatus]);

  const clear = useCallback(() => {
    if (recognitionRef.current) {
      userStoppedRef.current = true;
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    committedRef.current = '';
    transcriptRef.current = '';
    interimRef.current = '';
    acceptedResultsRef.current = new Set();
    setTranscriptState('');
    setDurationSeconds(0);
    updateStatus('ready');
  }, [updateStatus]);

  useEffect(() => {
    if (speechState !== 'listening') return;
    const timer = window.setInterval(() => setDurationSeconds(seconds => seconds + 1), 1000);
    return () => window.clearInterval(timer);
  }, [speechState]);

  useEffect(() => () => {
    if (recognitionRef.current) {
      recognitionRef.current.onresult = null;
      recognitionRef.current.onerror = null;
      recognitionRef.current.onend = null;
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
  }, []);

  return { transcript, setTranscript, speechState, durationSeconds, supported, start, stop, continue: start, clear };
}
