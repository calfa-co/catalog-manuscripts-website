import type {
  ManuscriptRecord,
} from '../types/catalog'

/*
 * A correction is sent to GitHub as an issue. The issue holds a
 * small JSON block, read by a workflow in the data repository
 * (.github/scripts/apply_correction.py):
 *
 *   {"id": "V1091",
 *    "changes": [{"field": "relieur", "from": "old", "to": "new"}]}
 *
 * "from" must appear exactly once in the field. Otherwise the
 * workflow refuses the correction.
 */

export interface TextChange {
  from: string
  to: string
}

export interface FieldChange {
  field: string
  label: string
  before: string
  after: string
}

export interface Issue {
  title: string
  body: string
}

/* Shorter fields are sent whole: easier to read on GitHub. */
const WHOLE_FIELD_LENGTH = 120

/* Unchanged text kept on each side of a change in a longer field. */
const CONTEXT_LENGTH = 40

/* GitHub rejects links longer than about 8,000 characters... */
export const MAX_ISSUE_URL_LENGTH = 7000

/* ...and issues longer than 65,536 characters. */
export const MAX_ISSUE_BODY_LENGTH = 65000


function appearsOnce(
  text: string,
  passage: string,
): boolean {
  const first =
    text.indexOf(passage)

  return (
    first !== -1 &&
    text.indexOf(passage, first + 1) === -1
  )
}


/*
 * The smallest passage that holds the whole change and appears
 * only once in the field.
 */
export function findChange(
  before: string,
  after: string,
): TextChange {
  if (before.length <= WHOLE_FIELD_LENGTH) {
    return { from: before, to: after }
  }

  // Count the characters that are the same at both ends.
  const shortest =
    Math.min(before.length, after.length)

  let start = 0

  while (
    start < shortest &&
    before[start] === after[start]
  ) {
    start += 1
  }

  let end = 0

  while (
    end < shortest - start &&
    before[before.length - 1 - end] ===
      after[after.length - 1 - end]
  ) {
    end += 1
  }

  // Add text on both sides until the passage is unique. This
  // always ends: the whole field is unique in itself.
  for (
    let context = CONTEXT_LENGTH;
    ;
    context *= 2
  ) {
    const left =
      Math.max(0, start - context)

    const right =
      Math.max(0, end - context)

    const from =
      before.slice(left, before.length - right)

    if (appearsOnce(before, from)) {
      return {
        from,
        to: after.slice(left, after.length - right),
      }
    }
  }
}


export function buildCorrection(
  record: ManuscriptRecord,
  changes: readonly FieldChange[],
  options: {
    pageUrl: string
    imageUrl?: string
    note?: string
  },
): Issue {
  const labels =
    changes.map((change) => change.label)

  const json =
    JSON.stringify(
      {
        id: record.id,
        changes: changes.map((change) => ({
          field: change.field,
          ...findChange(change.before, change.after),
        })),
      },
      null,
      1,
    )
      // So that the text can never close the block early.
      .replace(
        /[`<>]/g,
        (character) =>
          `\\u00${character.charCodeAt(0).toString(16)}`,
      )

  const lines = [
    `**Record:** ${record.id} (${record.source}, catalogue number ${record.number}, ${record.volume})`,
    `**Corrected:** ${labels.join(', ')}`,
    `**Page:** ${options.pageUrl}`,
  ]

  if (options.imageUrl) {
    lines.push(`**Scan:** ${options.imageUrl}`)
  }

  lines.push(
    '',
    '<!-- correction:begin -->',
    '```json',
    json,
    '```',
    '<!-- correction:end -->',
    '',
  )

  const note =
    options.note?.trim()

  if (note) {
    lines.push(`**Explanation:** ${note}`, '')
  }

  lines.push(
    '_Please keep the block above as it is: it is read by a program._',
  )

  return {
    title:
      `[${record.id}] Correction: ` +
      (labels.length <= 3
        ? labels.join(', ')
        : `${labels.length} fields`),
    body: lines.join('\n'),
  }
}


export function buildIssueUrl(
  repository: string,
  issue: Issue,
): string {
  const params =
    new URLSearchParams({
      title: issue.title,
      body: issue.body,
    })

  return `${repository}/issues/new?${params.toString()}`
}
