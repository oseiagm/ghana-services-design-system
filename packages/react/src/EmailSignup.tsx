import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import { postTo, type FormAction } from './util.js';
export interface EmailSignupProps { id: string; title: string; /** Where the address is sent, or a function that gets it. */ action: Exclude<FormAction, undefined>; /** What people get, and how often. */ text: string; privacyHref: string; level?: 2 | 3; error?: string }
export function EmailSignup({ id, title, action, text, privacyHref, level = 2, error }: EmailSignupProps) {
  const H = `h${level}` as 'h2';
  return <form className="gs-signup" {...postTo(action)} aria-labelledby={`${id}-title`}>
    <div><H id={`${id}-title`}>{title}</H><p>{text}</p></div>
    <div><TextInput id={id} label="Email address" type="email" autoComplete="email" error={error} required /><Button type="submit">Sign up</Button><p className="gs-hint">You can stop at any time. <a href={privacyHref}>How we use your email address</a></p></div>
  </form>;
}
