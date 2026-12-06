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
- Apply explicit learned dictation substitutions in the browser through `src/lib/correccoes-ditado.ts` before formatting normalization; use current active vocabulary, Unicode word boundaries and a single pass to avoid guessed or cascading clinical changes.
- Capture microphone audio with `{ audio: true }` and forward only audio and format to external transcription; do not inject macroscopic or learned spelling hints, to preserve the stable transcription baseline.
- Run unit tests with the dedicated Vitest configuration rather than the app's SSR plugins, so mocked server-function handlers are tested without RPC transformation.
