<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## ChemLab architecture
- Keep the bounded educational chemical library and curated exact-match reaction engine in src/lib/chemistry.ts; unmodeled substances must never be ignored.
- Keep chemistry rules independent of presentation, with conservation and unsupported-mixture tests in src/test/chemistry.test.ts.
- Share transient lab selections and preferences via LabProvider at the root so navigation preserves a visit's workspace.
- Store experiment history in Cloud; server-generated high-entropy HTTP-only visitor cookies scope every server read and delete by a hash, and never accept owner identity from client input.
- Keep the schematic glassware visualization SVG-based and observation-driven; do not animate unsupported or condition-dependent outcomes as confirmed effects.
- Use semantic laboratory colors in src/styles.css for all UI and SVG colors.
- Keep learning answer validation in src/lib/learning.ts and test correct and incorrect answers independently of the learning interface.
