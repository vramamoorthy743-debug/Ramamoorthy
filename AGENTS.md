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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (LexForge)

- Domain data models live in `src/lib/lexforge/types.ts`; demo datasets in `src/lib/lexforge/data/`; logic in `src/lib/lexforge/services/` as pure functions over plain data. Why: services can later be backed by an API, legal-document database or RAG pipeline without touching screens.
- Screens never hand-list derived results (affected specifications, conflict scope, rights coverage); they call the services. Why: amendment impact and scope must stay consistent everywhere.
- A `LegalClaim` may have `verification.status: "verified"` only if it is an exact quote checked against the official source, with `checkedOn` set; paraphrases are always `unverified`. `src/test/lexforge.test.ts` enforces this. Why: zero-fabrication citations.
- Invented content (simulated amendments, deliberately wrong claims) carries `demo`/`kind: "simulated"` and renders with `DemoBadge`. Why: mock analysis must never read as real legal analysis.
- Dashboard screens wrap their content in `AppShell` (`src/components/lexforge/AppShell.tsx`), which owns the sidebar, journey order (`journey`) and disclaimer; the landing page has its own layout. Why: one place for navigation.
- Session state (scope, agent run, simulated amendments, open citation) lives in `LexForgeProvider` mounted in `__root.tsx`; nothing is persisted yet. Why: prototype with no backend.
- Shareable view state (conflict filters, selected specification) lives in URL search params.
