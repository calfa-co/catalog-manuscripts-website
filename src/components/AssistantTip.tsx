import { useId, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  EXAMPLE_QUESTION,
  MCP_URL,
} from '../config/assistants'

/*
 * A button that opens a short guide: how to ask the catalogues
 * from an AI assistant.
 */
export default function AssistantTip() {
  const [open, setOpen] =
    useState(false)

  const [copied, setCopied] =
    useState(false)

  const guideId =
    useId()

  function copyAddress() {
    navigator.clipboard
      .writeText(MCP_URL)
      .then(
        () => setCopied(true),
        // The address can still be selected by hand.
        () => setCopied(false),
      )
  }

  return (
    <div className="assistant-tip">

      <button
        type="button"
        className="secondary-action"
        aria-expanded={open}
        aria-controls={guideId}
        onClick={() =>
          setOpen(!open)
        }
      >
        Use with your AI assistant
      </button>

      {open && (
        <section
          id={guideId}
          className="assistant-guide"
          aria-label="Use the catalogues in an AI assistant"
        >
          <h2>
            Ask the catalogues in your own words
          </h2>

          <ol>
            <li>
              In the settings of any AI assistant that accepts MCP
              connectors, such as Claude or Vibe, add a custom
              connector with this address:

              <span className="assistant-address">
                <code>{MCP_URL}</code>

                <button
                  type="button"
                  className="assistant-copy"
                  onClick={copyAddress}
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </span>
            </li>

            <li>
              Ask your question, in any language. For example:

              <q className="assistant-example">
                {EXAMPLE_QUESTION}
              </q>
            </li>
          </ol>

          <p>
            No account is needed. Assistants make mistakes: check
            the records they cite.{' '}
            <Link to="/about/assistants">
              More about this
            </Link>
          </p>
        </section>
      )}

    </div>
  )
}
