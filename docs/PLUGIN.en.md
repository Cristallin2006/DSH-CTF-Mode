# DSH CTF mode

An installable bundle for DeepSeek Harness 0.3.0. It combines a CTF agent preset, host-delivered specialist skills, session route controls, analysis memory, and supervised native Solvers.

## Compatibility

- DSH `0.3.0-rc.3` or newer. This release was validated on `0.3.0-rc.3`; `engines.dsh` accepts the 0.3.0 prerelease series.
- Node `24.22.3` or newer, or `26.13.1` or newer.
- The analysis runtime currently requires a native Linux / WSL filesystem; state must not live under `/mnt`.
- `python3` is required. The CTF route controls are shown in the Web profile.

## Install

In DSH, open **Plugins → Add plugin**:

1. Paste the tag-pinned Git address below.
2. Install, then choose **Enable now**. You can also switch on **DSH CTF mode** under Installed plugins.

```text
github:Cristallin2006/DSH-CTF-Mode#v0.8.0
```

Command-line equivalent:

```bash
dsh plugin --profile web add github:Cristallin2006/DSH-CTF-Mode#v0.8.0
```

If the profile still contains the legacy manual rows `hooks-claude-code`, `analysis-memory`, `analysis-control`, `analysis-orchestration`, `dsh-ctf-ui` or `preset-ctf`, remove them first. The profile layer loads after bundle layers and would keep loading the old code. DSH 0.2.x also read `.agent-presets`; DSH 0.3.0 no longer does.

After installing, choose **CTF mode** in a new session's preset menu. Existing sessions keep their preset. The CTF route panel appears in the session header, and Settings adds a default-preference section for new CTF sessions.

## What it enables

- A CTF agent preset copied from the running DSH Standard preset's tool composition, with the `ctf-mode` host plugin added. It registers a new preset and does not replace Standard.
- A host skill provider that exposes this repository's `skills/` as a separate skill source alongside project and user skills.
- Analysis session, memory, optional control and optional orchestration plugins. Their tools remain subject to native session permissions, sandboxing and user authorization.
- Read-only collaboration children and supervised Solvers use DSH 0.3 native `startActivation` and persisted sessions. Required skill bodies and references are delivered by the host.
- Web controls for the session route and default preferences.

## Use

1. Create a session with the **CTF mode** preset.
2. Check `dsh_ctf`, then choose `solo` or `orchestrated` with a task-specific reason and skill plan. The host delivers complete required skills and references before the next model step.
3. For recoverable or collaborative analysis, create/bind an analysis task with `analysis_session` and save sourced conclusions through `dsh_memory_write`. Memory is not authority and does not establish target acceptance.
4. For substantial work with independent execution branches, enable `dsh_orchestration` when useful. It dispatches supervised native Solvers; cancellation and teardown must confirm that native child sessions settled.

## Boundaries

- This bundle does not increase model permissions, sandboxing, approvals or network authorization, and it provides no global request quota.
- Skill delivery and tool receipts are host facts, not evidence of model understanding or target acceptance.
- Python assets, Ghidra and other specialist tools still depend on what is installed locally.
- Do not keep two sets of same-id profile rows. Legacy DSH 0.2.x manual installations use a different mechanism.

## Maintenance

After upgrading DSH, regenerate the preset declaration if the Standard tool composition changed:

```bash
DSH_NATIVE_PACKAGE_ROOT=/path/to/@deepseek-ai/dsh python3 tools/build_bundle_patch.py
```

Commit `cordis.patch.yml` and the version, then install or update the bundle.
