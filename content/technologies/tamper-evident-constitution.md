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
verified: 2026-12-07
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

[^rekor]: Sigstore, Rekor log API, read 7 Dec 2026. <https://rekor.sigstore.dev/api/v1/log>
[^anthropic]: Anthropic, "Claude's new constitution", 22 Jan 2026, and the constitution page, read 7 Dec 2026. <https://www.anthropic.com/news/claude-new-constitution> <https://www.anthropic.com/constitution>
[^conway]: Conway Research, automaton: `src/replication/constitution.ts`, `src/self-mod/code.ts`, `src/agent/tools.ts`, `constitution.md`; repository last pushed 26 Aug 2026, read 7 Dec 2026. <https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts> <https://github.com/Conway-Research/automaton/blob/main/src/self-mod/code.ts> <https://github.com/Conway-Research/automaton/blob/main/src/agent/tools.ts> <https://github.com/Conway-Research/automaton/blob/main/constitution.md>
[^punkgo]: "Right to History", arXiv:2602.20214, 23 Feb 2026; PunkGo kernel repository. <https://arxiv.org/abs/2602.20214> <https://github.com/PunkGo/punkgo-kernel>
