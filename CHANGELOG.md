# Changelog

## 0.8.1 — Pwn and reverse skill cards, 2026-12-18

- Promote the current pwn-exploit and reverse method-card work to `main` for a stable release. This includes the 17 `pwn-exploit` optional method cards and the four reverse cards: ELF loader/relocation analysis, firmware OTA/key material recovery, SIGTRAP instruction decryption, and verification/decoy boundary triage. The affected skills' indexes and optional cards are installed; no new required-reference manifest entries are added.
- Generalizes evidence boundaries rather than target-specific recipes: pwn cards keep the method-only `browser-pwn` §7 revision; reverse cards add input-dependent code decryption, TF/syscall/debugger timing, loader-level anti-debug, cross-architecture dynamic extraction, and white-box/VM/record/payload decoy triage.
- Package version advances to 0.8.1 to mark the stable skill update. Plugin code, tool permissions, profile schema, and orchestration behavior are unchanged from 0.8.0. The `exp/ctf-mod-exp` method-library branch and its non-PWN cards remain experimental and are not part of this release.
- Tests: the production synthetic suite passes; no external model or target calls are required by this release.

## 0.8.0 — DSH 0.3.0 plugin bundle, 2026-12-17

- Package the suite as the installable `@cristallin2006/dsh-ctf-mode` DSH bundle: root `package.json`, generated `cordis.patch.yml`, locales, icon, detail documents and a package skill provider. Install from **Plugins → Add plugin** with the pinned Git tag; no manual file copy or `.agent-presets` directory on DSH 0.3.0. A generated CTF preset copies the installed Standard composition and adds only the CTF host plugin.
- Fix the self-check failure for required skill delivery. The native visibility guard now recognizes DSH runtime-context snapshots in the current `<system-reminder>` framing, and the native skill-delivery test covers direct delivery, follow-up content reload, compaction, hidden/missing/oversized/escaped/suppressed material, catalog use and Observer isolation on DSH 0.3.0.
- Migrate native child lifecycles to `startActivation`: persisted child identity, awaited child end, scoped persona and tool composition, read-only collaboration children restricted to `dsh_evidence`, and persistent resume guards. Native tests verify supervised Solver skill delivery and real read-only collaboration results.
- Create the analysis-state schema during hooks activation and make memory, control and orchestration wait for the base tables. A fresh profile now activates all seven components without a pre-created database. The hooks bridge and hook protocol are bundle dependencies (`0.3.0-rc.3`), removing the legacy global-install requirement.
- Replace the removed `ctx.settings.register` dependency with file-backed CTF preferences. Update Remote method markers, strict client codecs and the client contribution identity for DSH 0.3.0; verified the session route panel (status, route switches, Hook readiness) in a real Web host. Main-session forks now keep independent CTF state; native subagents remain isolated.
- Knowledge updates: mandatory reference policy for `ctf-attack-chain`, WSL credential/host/flag navigation cards, `ctf-crypto` runtime diagnostics, `ctf-web` offline differential observations, evidence-first VM guidance in `ghidra-static`, and triage tables in `re-triage` and `vuln-audit`. Update the install manifest for the new files.
- Tests: the synthetic suite passes; `tests/run.py --native` now runs the DSH 0.3.0 native checks (`skill-delivery`, `memory-collab-native`), while the legacy DSH 0.2.x native set remains available as `--native-legacy`. Browser validation used an isolated Web host with no external model calls.

## Experimental branch — Offline RE workbench foundation, 2026-10-27

- Correct residual universal anti-debug/emulation claims and fixed engine ordering; extend existing Android/static/dynamic entries with optional workbench routing. No required solving sequence, new task deadline or extra permissions.
- Add passive path/venv-metadata discovery, explicit ELF32/64 PT_LOAD/rebase coordinates, immutable saved-file evidence copies and offline verification. Coordinate results retain ambiguity and caller-declared runtime identity; local completeness is separate from stream coverage and target acceptance.
- Explicit trusted MCP stdio inspection initializes and pages the tool catalog without tool calls. Uses owned temporary processes; Windows cleanup covers the direct child only. No persistent job manager or Android capability claim.
- Authored offline, owned-host JNI and native material-delivery checks. External Kahlo is separately pinned and built only in an isolated lab; not bundled, installed or automatically registered by this distribution. See docs/RE-WORKBENCH.md for staged scope.

## Unreleased — Optional BEAM, CRC and saved evidence, 2026-10-27

- Add optional Elixir/BEAM Web, static BEAM/ETF subset, CRC oracle and saved-file chunk references; connect bilingual catalog, installation and selected native material delivery.
- Independently authored offline tools inventory BEAM without execution, check explicit CRC models/finite candidates without online queries, and assemble existing chunks without partial artifacts or overwrites. Bounds are configurable and failures explicit. Unknowns, conflicting evidence and multiple candidates remain visible.
- Correct the old CRC linearity/GF(2) example. Memory candidate schema 0.2 stays unchanged; validation now identifies missing/type/enum paths without echoing private values or bypassing lifecycle/permission checks.
- Synthetic malformed/known-vector/native material checks only; no real model, target request, full opcode disassembler, release bootstrap or new benchmark claim. Existing v0.7.0 archives remain unchanged.

## Unreleased — Optional WAF and allowlist diagnostics, 2026-10-27

- Integrate the publish copy's conditional Web reference on distinguishing application authorization, filtering, gateways, Bot challenges and rate limits; compare checkers with final consumers and verify actual business semantics.
- Connect skill/quick-reference/diagnostic routes, the public install manifest and bilingual knowledge search. The topic stays optional; existing core-only delivery, tool permissions and request controls remain unchanged.
- Verify installed discovery, exact paged reads and selected Solver material delivery with local synthetic adapters. No live target requests, external model calls or new benchmark claim.

## Unreleased — Native CTF preset controls, 2026-10-25

- Opt-in native custom CTF card, generated from the installed DSH Standard composition. No vendor patch, copied upstream bundle in this repository, or default-preset replacement.
- Separate soft per-session/new-session preferences from the actual route and current Hook/material receipts. Session controls use authenticated native Remote calls, strict inputs, idle-maintenance ownership, revision checks and existing orchestration drain guards.
- Compact reads never resume cold agents; controls do not dispatch or cancel work. Existing specialist plans and explicit legacy route pins remain effective. Runtime route state resets after host restart.
- Isolated browser interaction and deterministic native tests; no external model/target calls or benchmark claim. Main only, outside the existing v0.7.0 archive.

## Unreleased — Runtime plans, exact streams and lifetime knowledge, 2026-10-25

- Optional loader/libc, mallocng, libxml2 and nginx cards; extend existing protocol, decompiler, worker and memory guidance. No fixed solving sequence, all-call checklist, automatic seed-window expansion or new task limits.
- Standard-library ELF64-LE x86-64/AArch64 static inventory and explicit argv/environment plans. Missing/ambiguous dependencies remain visible; no target execution, library loading, downloads, original patches or claim of ABI/remote equivalence.
- Injected exact byte streams and explicit length/opcode layouts. Shared buffers, monotonic whole-operation deadlines, short-frame failures and confirmed/unknown write progress; existing relay defaults stay compatible. No connections, automatic replay or resource takeover.
- Publish previously installed VM semantics/saved-state comparison and restricted PE64 CALL-copy helpers, with original/derived observation and intervention boundaries. A corrected native CTF test checks the actual skill heading. These tools do not run challenge samples or prove complete equivalence/acceptance.
- Authored static/local I/O, harmless native environment and full material-delivery checks; no external model or challenge requests. Existing benchmark records and preview archives are unchanged.

## Unreleased — Relay sessions and read-only observations, 2026-10-24

- Optional layered-framing/session and process-observation references. Extend existing ABI, negative-evidence, method publication and heap-state guidance without a six-stage playbook or per-call solving gate.
- Named example16-LE codec with consistent injected Direct/Tunnel interfaces, exact boundaries/remainders, shared per-layer sequence state and explicit caller reconciliation. No connection, automatic retry, counter rollback or secret publication; previous uncertain outcomes stay recorded.
- Read-only Linux worker snapshots use explicit PID/root scope, exact tokens, process/image identity and PT_LOAD/maps correlation. No latest-worker selection, debugger attach, signals or descendant resource takeover.
- Saved-output receipts preserve multiple candidates and byte locators; caller expectations, echoes, execution status and repeated content stay separate from unknown program/platform acceptance. No exploit command execution or fixed cross-instance flag equality.
- Authored in-memory/native-worker tests and deterministic material delivery; no real models, challenge binaries or external target calls. Main only, with no new benchmark claim or change to existing v0.7.0 archives.

## Unreleased — Local multi-stage evidence, 2026-10-24

- Optional SQLite extension, seccomp and multi-stage local-analysis cards; extend existing decompiler guidance without universal solving checklists. Distinguish circular consistency from independent evidence, API objects from integers, and socket I/O from pipes.
- Independent stdlib BPF decoder/single-input evaluator and synthetic policy generator; read-only ELF64 LE x86-64 API-table candidates with explicit relocation/layout limits. No filter installation, library loading, fixed challenge offsets or automatic candidate adoption.
- Linux private-path supervisor: explicit argv, copied fixtures, raw socketpair I/O, owned-listener readiness without probe connections, pidfd cleanup of direct children and receipts. Mount/setuid/network isolation and DSH resource-adapter integration remain unsupported; existing resource preflight stays enforced.
- Non-running memory writes return structured non-persistence/recovery references without reopening tasks or copying bodies; terminal-state and completion checks stay enforced.
- Authored parser/lifecycle and deterministic native material checks, with no external model or target calls. Main only; no new benchmark claim or changes to the existing v0.7.0 archive.

## Unreleased — Windows user-mode evidence and native observation, 2026-10-23

- Standard-library PE32/PE32+ static triage: bounded metadata reads, version-sized Load Config, CLI-header hints and CET compatibility from the extended debug directory. Separate file declarations, unknown runtime policy and undetermined exploitability. Existing pwn_triage CLI routes PE to it; ELF behavior stays compatible.
- Optional Windows mitigation, heap/object, ABI/ROP and debugging references. Existing historical examples retain scope boundaries. No fixed backend order or automatic brute-force, policy, Page Heap or persistent debugger configuration.
- Native Windows x64 Python debug API observer for explicitly launched x64/WOW64 children: current exception contexts, raw stack snapshots, module bases, byte-preserving I/O, process-policy snapshots, caller-controlled experiment budgets and cleanup of only its own child. No attach, elevation, injection, symbols download or claim of full stack unwinding. Read-only PID policy query is separate.
- Authored malformed/controlled PE tests plus explicitly requested Windows-native fixture checks; Linux CI runs offline cases. Native material tests check full selected references, on-demand visibility and unchanged Solver permissions. Large acceptance receipts use the existing work_document fallback without weakening assertions.
- This update is on main, not in the existing v0.7.0 Preview archive. No external model/target calls or new benchmark claim.

## Unreleased — Optional knowledge library v1 / orchestration 0.8.1, 2026-10-22

- Bilingual, transparent lexical navigation for an initial 12 maintained specialist references. Original native skill visibility and local providers apply; exact Unicode pages retain hashes and snapshot checks. Unlisted skills remain discoverable.
- Workspace-scoped method cards explicitly distilled from reviewed method_candidate records. Private drafts, redaction review, immutable card bodies, versioned publish/reject/retire, source-change warnings and complete paged reads. No original task/source identifiers or evidence bodies are exported with cards.
- Lookup and adoption are optional. No new solving gate, background curator, vector service, automatic skill changes or Solver/global-project access. No total method-count cap or recent-history scan window.
- Additive method tables; memory candidate schema 0.2 and runtime 1.0.9 stay unchanged. Offline acceptance includes 505 methods and actual native coordinator/Solver boundaries, with no external model or target calls. Historical benchmark and v0.7.0 download archives are unchanged.

## Unreleased — Long tasks / orchestration 0.8.0, 2026-10-21

- Removed cumulative 64-work / 512-map-key limits. Database-paged status prioritizes active/pending/review work; map coverage exposes every objective-bound branch, with streaming scoped consistency checks.
- Long goals, task questions, handoffs, target descriptions and followups retain exact immutable text with bounded per-Solver material reads. Required reads gate execution; critical constraints and required skill/reference delivery remain complete or explicitly blocked. Large files remain explicit authorized input references.
- Complete received Solver result revisions are stored separately with hashes; inline previews are marked. New `work_document` pages preserve exact stored work JSON, and large native replies use explicit summary markers to avoid host truncation.
- Large unresolved sets are staged in CAS batches and frozen for resolution; all branches are checked consistently by JS and Python. Work basis v2 hashes stream metadata instead of retaining full history bodies. Runtime 1.0.9 reads previous decision bases without silently reclassifying them.
- Offline acceptance covers 100 works/issues, 700 map keys, multi-MiB referenced input, long native messages/results and same-child retry. No external model service or target requests. Existing v0.7.0 download archives and historical benchmark claims are unchanged.

## Unreleased — Target map v1 / orchestration 0.7.1, 2026-10-21

- Optional parent-only `dsh_target_map`: typed target structure, goal dependencies and coverage from real objective-bound work. The map stores reviewed memory revision references, not copied evidence or work state.
- Explicit endpoint revisions, per-target invalidation, original-file drift checks, conflict flags and bounded focused snapshot pages. Config references stay inferred; recorded observations are not independent verification.
- Additive SQLite index/history tables; existing memory 0.2 candidate schema, Solver grants, completion guards and resource authority remain unchanged. No automatic exploration, dispatch, credential sharing or global Solver map access.
- Isolated map and actual native-host permission regressions; no external model/target calls. This change has not been benchmarked and is not included in the existing v0.7.0 Preview archive.

## Unreleased — Knowledge update, 2026-10-21

- Four small professional core cards using the existing v1 reference policy; specialist topics remain on demand. No orchestration engine/schema/permission changes.
- Initial legacy references now state conditions instead of universal tool order, root-cause claims or broad daemon cleanup.
- `crypto_sanity.py`: explicit Base64 alphabet/padding; unknown padding exits 3; JSON diagnostics; preserved binary bytes and exact newline checks by default (`--strip-final-newline` opts into line-content checks). Legacy Base64 defaults and successful keys remain. See [compatibility](tests/knowledge/README.md).
- `model_diff.py`: pattern descriptions no longer exclude algorithm/model causes; output explicitly records an undetermined root cause for divergences.
- Fourteen format/diagnostic tests, 18 public samples (8 production-tool samples + 10 authored grader fixtures), and actual professional-card native delivery/cost checks. Synthetic checks are not model solving or routing scores.

## v0.7.0 Preview — 2026-10-21

Experimental distribution release. Runtime orchestration remains version 0.7.0; the new onboarding tools do not alter an existing installation automatically.

- Continuable native Solvers, explicit handoffs, supervision, review and durable task state.
- Required skill/reference delivery before child inference, while keeping other skills discoverable.
- Scoped read-only memory grants, separate source permissions, neutral review and premise invalidation.
- Finite byte-transform search with explicit ranges, coverage, candidate criteria and replay.
- New read-only installation preview, conflict backups, dependency doctor and separate full-mode overlay.
- Two reproducible synthetic examples, three-language README entry points, contribution guide and synthetic CI.

Distribution acceptance: 10 Linux installer tests (8 applicable tests on Windows, 2 Linux-only skips), 13 recovery tests, 15 existing synthetic/native regression groups, both examples, and a native-host boot using the installer-generated overlay. All model adapters were local/deterministic; no configured model service was called.

Validated host: Linux/WSL, DSH 0.1.5-rc.3, Node.js 24.21.0, Python 3.10+. Native Windows plugin integration is not accepted by this release. Specialist tools and model configuration are installed separately. Full installation requires the explicit database initialization and new-profile steps in [QUICKSTART](docs/QUICKSTART.md).

Synthetic tests exercise mechanisms without external model or target requests. They do not establish real-model solving quality. The **2026-10-18 TSecBench v1 local-mode** record (96.94, 22300 points, 71/74 flags) predates this distribution release; it is not a fresh v0.7.0 evaluation or a claim of benchmark improvement.

Orchestration remains opt-in and experimental. See the README for resource-control and lifecycle limitations. When upgrading, pause/drain work, inspect the installer preview and preserve current state; do not restore an old database over newer work.
