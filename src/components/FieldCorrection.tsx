/*
 * The button shown next to a text, and the text area that takes
 * the place of the text while it is being corrected.
 */

export function CorrectButton({
  label,
  editing,
  onClick,
}: {
  label: string
  editing: boolean
  onClick: () => void
}) {
  const action =
    editing
      ? `Cancel the correction of ${label}`
      : `Correct ${label}`

  return (
    <button
      type="button"
      className={
        editing
          ? 'field-correct-button field-correct-button-active'
          : 'field-correct-button'
      }
      aria-label={action}
      title={action}
      onClick={onClick}
    >
      {editing ? 'Cancel' : 'Correct'}
    </button>
  )
}


export function FieldEditor({
  label,
  text,
  onChange,
}: {
  label: string
  text: string
  onChange: (text: string) => void
}) {
  return (
    <textarea
      className="field-editor"
      lang="hy"
      aria-label={`Corrected text: ${label}`}
      // Used by browsers that cannot fit the box to its text.
      rows={Math.min(
        14,
        Math.ceil(text.length / 60) + 1,
      )}
      spellCheck={false}
      autoFocus
      value={text}
      onChange={(event) =>
        onChange(event.target.value)
      }
    />
  )
}
