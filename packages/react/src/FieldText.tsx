/** The hint and error above a field. */
export function FieldText({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return <>
    {hint && <p className="gs-hint" id={`${id}-hint`}>{hint}</p>}
    {error && <p className="gs-error" id={`${id}-error`}><span className="gs-visually-hidden">Error: </span>{error}</p>}
  </>;
}
