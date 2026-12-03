import { useState } from 'react'

import {
  buildCorrection,
  buildIssueUrl,
  MAX_ISSUE_BODY_LENGTH,
  MAX_ISSUE_URL_LENGTH,
  type FieldChange,
} from '../utils/correction'

import type {
  ManuscriptRecord,
} from '../types/catalog'


/*
 * Shown at the bottom of the screen while a record is being
 * corrected. Sends every corrected text in a single issue.
 */
export default function CorrectionBar({
  record,
  repository,
  changes,
  imageUrl,
  onClose,
}: {
  record: ManuscriptRecord
  repository: string
  changes: readonly FieldChange[]
  imageUrl?: string
  onClose: () => void
}) {
  const [note, setNote] =
    useState('')

  /*
   * The text that was last sent or copied. Any later edit makes
   * it differ from the current one, which asks to send again.
   */
  const [sentBody, setSentBody] =
    useState<string | null>(null)

  const [copiedBody, setCopiedBody] =
    useState<string | null>(null)

  const [copyFailed, setCopyFailed] =
    useState(false)

  const issue =
    changes.length > 0
      ? buildCorrection(
          record,
          changes,
          {
            pageUrl: window.location.href,
            imageUrl,
            note,
          },
        )
      : null

  const url =
    issue
      ? buildIssueUrl(repository, issue)
      : ''

  const tooLongForIssue =
    issue !== null &&
    issue.body.length > MAX_ISSUE_BODY_LENGTH

  const tooLongForLink =
    url.length > MAX_ISSUE_URL_LENGTH

  const sent =
    issue !== null &&
    issue.body === sentBody

  const copied =
    issue !== null &&
    issue.body === copiedBody


  function copy(body: string) {
    navigator.clipboard
      .writeText(body)
      .then(
        () => {
          setCopiedBody(body)
          setCopyFailed(false)
        },
        () => setCopyFailed(true),
      )
  }


  let message: string

  if (!issue) {
    message =
      'Edit the text, then send your correction.'
  } else if (tooLongForIssue) {
    message =
      'This is too long for one issue. Correct fewer texts at a time.'
  } else if (copyFailed) {
    message =
      'Your browser did not allow the copy. Correct fewer texts at a time.'
  } else if (sent) {
    message = tooLongForLink
      ? 'In the GitHub tab, paste the text, then press Create.'
      : 'In the GitHub tab, press Create to finish.'
  } else if (tooLongForLink) {
    message =
      'This is too long for a link. Copy it, then paste it on GitHub.'
  } else {
    message =
      `${changes.length} ${changes.length === 1 ? 'text' : 'texts'} corrected. ` +
      'An editor will check before publishing.'
  }


  return (
    <section
      className="correction-bar"
      aria-label="Your correction"
    >

      <p role="status">
        {message}
      </p>

      <input
        type="text"
        className="correction-note"
        aria-label="Explanation (optional)"
        placeholder="Explanation (optional)"
        value={note}
        onChange={(event) =>
          setNote(event.target.value)
        }
      />

      <div className="correction-bar-actions">

        {!issue || tooLongForIssue ? (
          <button
            type="button"
            className="primary-action"
            disabled
          >
            Send to GitHub
          </button>
        ) : tooLongForLink ? (
          <>
            <button
              type="button"
              className="secondary-action"
              onClick={() =>
                copy(issue.body)
              }
            >
              {copied ? 'Copied' : '1. Copy'}
            </button>

            <a
              href={buildIssueUrl(
                repository,
                { ...issue, body: '' },
              )}
              target="_blank"
              rel="noreferrer"
              className="primary-action"
              onClick={() =>
                setSentBody(issue.body)
              }
            >
              2. Paste on GitHub
            </a>
          </>
        ) : (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="primary-action"
            onClick={() =>
              setSentBody(issue.body)
            }
          >
            Send to GitHub
          </a>
        )}

        <button
          type="button"
          className="secondary-action"
          onClick={onClose}
        >
          {sent ? 'Done' : 'Discard'}
        </button>

      </div>

    </section>
  )
}
