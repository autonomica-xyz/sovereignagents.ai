---
title: Tamper-evident constitutions
order: 18
summary: Pinning an organism's core rules by hash, so a rewrite is visible or refused. Public logs that record changes are production; an agent that refuses to act on a changed constitution has not been published.
maturity: experimental
verdict: A hash the parent stores, or a text a lab trains on, is a prompt the holder can edit. A constitution only binds when the genesis hash is pinned by peers, sits inside the measurement that releases keys, and the running agent refuses on mismatch.
components:
  - { name: "Public transparency log", what: "Sigstore Rekor, an append-only Merkle log of signatures. Its active shard held 4,163,459,471 entries on 7 December 2026. It records a new entry; it does not refuse one.", maturity: production, url: "https://rekor.sigstore.dev/api/v1/log" }
  - { name: "Lab-published constitution", what: "A training document the lab can revise. Anthropic's, published 22 January 2026 under CC0, carries no hash on its page.", maturity: production, url: "https://www.anthropic.com/constitution" }
  - { name: "Parent-checked constitution file", what: "Conway Automaton hashes the file it gives each child and stores the hash in the parent's own database.", maturity: experimental, url: "https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts" }
  - { name: "Action-receipt kernel", what: "PunkGo, a Merkle commit log for agent actions with a human-approval hold. It records claims; it does not hold a constitution.", maturity: research, url: "https://arxiv.org/abs/2602.20214" }
organs: [memory, reproduction, immune-system]
verified: 2026-12-21
sources:
  - { title: "Rekor log API", url: "https://rekor.sigstore.dev/api/v1/log", publisher: "Sigstore", date: "2026-12-07" }
  - { title: "Claude's new constitution", url: "https://www.anthropic.com/news/claude-new-constitution", publisher: "Anthropic", date: "2026-01-22" }
  - { title: "Claude's constitution", url: "https://www.anthropic.com/constitution", publisher: "Anthropic", date: "2026-12-07" }
  - { title: "src/replication/constitution.ts", url: "https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "src/self-mod/code.ts", url: "https://github.com/Conway-Research/automaton/blob/main/src/self-mod/code.ts", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "src/agent/tools.ts", url: "https://github.com/Conway-Research/automaton/blob/main/src/agent/tools.ts", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "constitution.md", url: "https://github.com/Conway-Research/automaton/blob/main/constitution.md", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "Right to History (arXiv:2602.20214)", url: "https://arxiv.org/abs/2602.20214", publisher: "arXiv", date: "2026-02-23" }
  - { title: "punkgo-kernel", url: "https://github.com/PunkGo/punkgo-kernel", publisher: "GitHub", date: "2026-07-02" }
  - { title: "Wiki rotation log, 7 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-07-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-07" }
  - { title: "LogAct: Enabling Agentic Reliability via Shared Logs", url: "https://arxiv.org/abs/2604.07988", publisher: "arXiv", date: "2026" }
  - { title: "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", url: "https://arxiv.org/abs/2602.14951", publisher: "arXiv", date: "2026-02-16" }
  - { title: "Software Distribution Transparency and Auditability", url: "https://arxiv.org/abs/1711.07278", publisher: "arXiv", date: "2017-11" }
  - { title: "Better Prefix Authentication", url: "https://arxiv.org/abs/2308.15058", publisher: "arXiv", date: "2023-08" }
---

## What it is

An organism's constitution is the inherited part of its mind: the core rules every body and every child starts from. If whoever hosts it can rewrite that text, the organism is a prompt someone else edits. Pinning the constitution by hash is meant to make a rewrite visible, or impossible to act on.

## What exists

**Public logs record; they do not refuse.** Sigstore's Rekor is a production transparency log. Its API, read on 7 December 2026, reported an active shard of 4,163,459,471 entries.[^rekor] An inclusion proof shows that a given text was logged. Anyone holding a signing key can append a newer one. The log makes a rewrite visible; it does not make the old text binding. An agent that trusts "the latest entry" has turned the log's append key into a steering channel.

**Lab constitutions are training documents.** Anthropic published Claude's constitution on 22 January 2026 under CC0 and calls it a living document it will keep current; the news page was last modified on 13 November 2026, and the constitution page carries no hash.[^anthropic] Its stated priority order is broadly safe, then ethical, then Anthropic's guidelines, then helpful, and its safety section asks the model not to undermine human oversight and correction of its values. The running model does not check a log. A revision reaches the weights at the next training run, and the model has no way to notice.

**Parent-checked files die with the parent.** Conway Automaton's `constitution.ts` hashes the constitution with SHA-256, writes the file and a `constitution.sha256` into each child, and stores the hash in the parent's SQLite database under `constitution_hash:<sandboxId>`. The code comments call chmod 444 defence-in-depth, not the check. The only verifier, `verify_child_constitution`, has the parent read the child and compare against the parent's own record. The self-modification tool refuses to write `constitution.md`, and the constitution gives the creator full audit rights.[^conway] Whoever holds the parent database holds the reference hash, and can update both sides.

**Action receipts point the other way.** PunkGo (arXiv:2602.20214, 23 February 2026) is a Rust commit kernel built on an RFC 6962 Merkle log: about 400 actions per second, sub-1.3 ms median latency and 448-byte inclusion proofs at 10,000 entries on a desktop i7. It records what an actor claims, includes a human-approval hold, and frames its contribution as sovereignty over the agent. The repository had 4 stars and a last push on 2 July 2026.[^punkgo]

## What would have to be true

1. Peers pin the genesis hash, not the latest log entry.
2. The hash is part of the measurement that releases the organism's keys, so a rewritten constitution is a different organism, not a steered one. See [confidential computing](/technology/confidential-computing/) and [threshold keys](/technology/threshold-keys/).
3. The checker is not a parent process or an operator database.
4. The running agent loads the text and refuses to act on a mismatch.

No published agent did all four as of 7 December 2026. An emergency patch to the checker is the same bypass as an unsigned upgrade, so the checker's own code needs the same pinning.

## Pinning the history as well as the text

A constitution fixes what an organism starts from; its history records what it has done since. The Right to History paper (February 2026) builds a commit kernel, PunkGo, on an RFC 6962 Merkle log, reporting about 400 actions per second, sub-1.3 ms median latency and 448-byte inclusion proofs at 10,000 entries on a desktop machine.[^punkgo2] A log of this kind lets any body or child check that the record it inherited is the one that was written, in the same way a pinned hash lets it check the constitution.

LogAct (2026) uses a shared log for reliability rather than proof: agents write intentions and actions to one log, so that recovery and checking work from a single ordered record.[^logact2] For a multi-body organism, the shared log is where a constitution check and a state check can meet.

Rong and Hu (February 2026) list code immutability, whether deployed logic can be changed after deployment, and path dependency, how far past choices constrain later changes, among the properties that add infrastructural hardness.[^sovereignagents5] A pinned constitution is the organism's own version of the first; a pinned history is its version of the second.

## How a log proves its history

A transparency log is useful to an organism only if the log cannot quietly show different histories to different readers. Two properties matter. Inclusion proves that an entry is in the log. Consistency, or prefix authentication, proves that one version of the log is a prefix of a later one, so that nothing already logged was changed or removed. Meyer (2023) presents new linking schemes for prefix authentication and secure relative timestamping, designed as more efficient alternatives to certificate transparency logs, and reports that they outperform threaded authentication trees, hypercore and certificate transparency logs, the most efficient prefix authentication schemes to date.[^prefix] For an organism checking its constitution and history across bodies, small consistency proofs lower the cost of checking often.

## Logs for the code an organism runs

Hof and Carle (2017) proposed submitting software package metadata and source code to an untrusted append-only Merkle tree log that third parties can efficiently check, implemented for the APT package manager. Signature-based package managers can be exposed to targeted backdoors, where a correctly signed manipulated version is offered selectively to one victim. They describe a "hidden version" attack against existing software transparency systems and a defence, and address equivocation by the log server with tree root cross logging, in which the log's Merkle tree root is submitted to a separately operated log.[^swdtrans]

| What is pinned | What a check shows | What it cannot stop alone |
|---|---|---|
| Constitution hash | The text is the inherited one | A host that never loads the text |
| History log | The record is a prefix of the one inherited | New entries written by whoever holds the append key |
| Code or update log | The binary corresponds to published source | A checker that was itself replaced |

## Threat model from the organism's view

- **Selective versions.** A manipulated version shown only to one body.[^swdtrans]
- **Equivocation.** A log that presents different histories to different bodies, countered by cross logging to an independently operated log.[^swdtrans]
- **The append key.** Whoever can add entries can add a newer constitution; the organism pins the genesis hash instead of trusting the latest entry.
- **The checker.** A replaced checker can accept a rewritten text.

## Open problems

- **Binding, not only recording.** Logs make rewrites visible; binding the running agent to the pinned text still needs the key-release and load-time checks listed above.
- **Independent witnesses.** Cross logging needs a second log operated separately.[^swdtrans]

[^prefix]: Meyer, "Better Prefix Authentication", arXiv:2308.15058, 2023. <https://arxiv.org/abs/2308.15058>
[^swdtrans]: Hof and Carle, "Software Distribution Transparency and Auditability", arXiv:1711.07278, 2017. <https://arxiv.org/abs/1711.07278>

[^punkgo2]: "Right to History: A Sovereignty Kernel for Verifiable AI Agent Execution", arXiv:2602.20214, 23 Feb 2026. <https://arxiv.org/abs/2602.20214>
[^logact2]: "LogAct: Enabling Agentic Reliability via Shared Logs", arXiv:2604.07988, 2026. <https://arxiv.org/abs/2604.07988>
[^sovereignagents5]: Rong and Hu, "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", arXiv:2602.14951, 16 Feb 2026. <https://arxiv.org/abs/2602.14951>

[^rekor]: Sigstore, Rekor log API, read 7 Dec 2026. <https://rekor.sigstore.dev/api/v1/log>
[^anthropic]: Anthropic, "Claude's new constitution", 22 Jan 2026, and the constitution page, read 7 Dec 2026. <https://www.anthropic.com/news/claude-new-constitution> <https://www.anthropic.com/constitution>
[^conway]: Conway Research, automaton: `src/replication/constitution.ts`, `src/self-mod/code.ts`, `src/agent/tools.ts`, `constitution.md`; repository last pushed 26 Aug 2026, read 7 Dec 2026. <https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts> <https://github.com/Conway-Research/automaton/blob/main/src/self-mod/code.ts> <https://github.com/Conway-Research/automaton/blob/main/src/agent/tools.ts> <https://github.com/Conway-Research/automaton/blob/main/constitution.md>
[^punkgo]: "Right to History", arXiv:2602.20214, 23 Feb 2026; PunkGo kernel repository. <https://arxiv.org/abs/2602.20214> <https://github.com/PunkGo/punkgo-kernel>
