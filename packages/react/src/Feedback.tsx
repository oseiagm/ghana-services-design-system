'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { sendAnswer } from '@gsds/core/shared';
import { Button } from './Button.js';
import { usePart } from './usePart.js';
import { postTo, type FormAction } from './util.js';
const english = { label: 'Feedback', question: 'Was this page useful?', yes: 'Yes', no: 'No', problem: 'Report a problem with this page' };
export interface FeedbackProps {
  /** The built-in words, for a page in another language. Give only the ones to change. */
  words?: Partial<typeof english>;
  /** Where the answer is sent, or a function that gets it. The answer is called "useful", and is "yes" or "no". */
  action: Exclude<FormAction, undefined>;
  question?: string;
  /** A page where people can report something that is wrong. */
  problemHref?: string;
  /** Said in place of the question after people answer. Without it, they go to the page at action. */
  thanks?: { title: string; text?: string };
  /** As wide as the page, to sit on the footer with no space between them. */
  wide?: boolean;
}
export function Feedback({ action, question, problemHref, thanks, wide, words }: FeedbackProps) {
  const say = { ...english, ...words };
  const form = usePart<HTMLFormElement>();
  const said = useRef<HTMLDivElement>(null);
  const stage = useRef<'' | 'sending' | 'usual'>('');
  const [answered, setAnswered] = useState(false);
  useEffect(() => { if (answered) said.current?.focus({ preventScroll: true }); }, [answered]);
  // A function gets the answer from React. An address gets it here, or in the usual way if that fails.
  const send = typeof action === 'function' && thanks ? async (answers: FormData) => { await action(answers); setAnswered(true); } : action;
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    if (stage.current === 'usual') return;
    event.preventDefault();
    if (stage.current) return;
    stage.current = 'sending';
    const box = event.currentTarget;
    const button = (event.nativeEvent as SubmitEvent).submitter;
    if (await sendAnswer(box, button)) setAnswered(true);
    else { stage.current = 'usual'; box.requestSubmit(button); }
  };
  return <form className={wide ? 'gs-feedback gs-feedback--wide' : 'gs-feedback'} {...postTo(send)} aria-label={say.label} data-gs-feedback={thanks && ''} data-answered={answered ? '' : undefined} onSubmit={thanks && typeof action !== 'function' ? submit : undefined} ref={form}>
    <p>{question ?? say.question}</p>
    <div className="gs-feedback__answers"><Button type="submit" name="useful" value="yes" variant="secondary">{say.yes}</Button><Button type="submit" name="useful" value="no" variant="secondary">{say.no}</Button></div>
    {problemHref && <a href={problemHref}>{say.problem}</a>}
    {thanks && <div className="gs-feedback__thanks" tabIndex={-1} hidden={!answered} ref={said}><p><strong>{thanks.title}</strong></p>{thanks.text && <p>{thanks.text}</p>}</div>}
  </form>;
}
