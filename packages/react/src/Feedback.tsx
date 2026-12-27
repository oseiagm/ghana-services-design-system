import { Button } from './Button.js';
import { postTo, type FormAction } from './util.js';
export interface FeedbackProps {
  /** Where the answer is sent, or a function that gets it. The answer is called "useful", and is "yes" or "no". */
  action: Exclude<FormAction, undefined>;
  question?: string;
  /** A page where people can report something that is wrong. */
  problemHref?: string;
}
export function Feedback({ action, question = 'Was this page useful?', problemHref }: FeedbackProps) {
  return <form className="gs-feedback" {...postTo(action)} aria-label="Feedback">
    <p>{question}</p>
    <div className="gs-feedback__answers"><Button type="submit" name="useful" value="yes" variant="secondary">Yes</Button><Button type="submit" name="useful" value="no" variant="secondary">No</Button></div>
    {problemHref && <a href={problemHref}>Report a problem with this page</a>}
  </form>;
}
