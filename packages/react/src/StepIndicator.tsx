export interface StepIndicatorProps {
  steps: string[];
  /** The step people are on, counting from 1. */
  current: number;
}
export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return <div className="gs-steps">
    <p>Step {current} of {steps.length}<span>: {steps[current - 1]}</span>{steps[current] && <small>Next: {steps[current]}</small>}</p>
    <ol>{steps.map((s, i) => <li key={s} data-done={i + 1 < current ? '' : undefined} aria-current={i + 1 === current ? 'step' : undefined}>{s}{i + 1 < current && <span className="gs-visually-hidden">, done</span>}</li>)}</ol>
  </div>;
}
