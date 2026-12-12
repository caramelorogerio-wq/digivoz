<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep voice parsing and recording-state restrictions in browser-safe pure helpers in `src/lib/comandos-voz.ts`, so command safety can be regression-tested without microphone hardware.
- Resolve numeric spoken analysis identifiers with the current year inside `formatarAnalise`, preserving explicit years and leading zeros; this keeps both analysis commands consistent.
- Apply explicit learned dictation substitutions in the browser through `src/lib/correccoes-ditado.ts` before formatting normalization; use current active vocabulary, Unicode word boundaries and a single pass to avoid guessed or cascading clinical changes.
- Capture microphone audio with `{ audio: true }` and forward only audio and format to external transcription; do not inject macroscopic or learned spelling hints, to preserve the stable transcription baseline.
- Run unit tests with the dedicated Vitest configuration rather than the app's SSR plugins, so mocked server-function handlers are tested without RPC transformation.

- Keep spoken sample-label formatting in `src/lib/normalizar-ditado.ts`; accept pauses before dashes and infer repeated identifiers only when they match an explicit outer number, to preserve clinical prose.
- Learn isolated, orthographically similar corrections only after optimization per sample; never learn on copy, export or save, to avoid clinical substitutions from rewritten prose.
- Keep the analysis identifier separate from sample titles and learning payloads; bind both visible identifier inputs to the same state for local-only export handling.
- Describe zero retention as the current report workflow, not a guarantee about external provider logs, legacy records or account storage, and keep the public privacy policy linked from entry and work screens.
