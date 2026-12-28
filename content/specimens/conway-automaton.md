---
name: Conway Automaton
kind: framework
by: Conway Research
since: 2026-02
status: active
statusEvidence: Last public commit 26 Aug 2026, within six months of assessment (GitHub API, 24 Nov 2026). The README says development has moved to Conway's internal environments, so public activity has paused.
level: 1
levelNote: The agent creates its own wallet, but runs in an ordinary VM on one company's cloud, where the operator can read and stop it.
ratings:
  privacy: { score: 0, note: "Runs in a plain VM; no TEE." }
  custody: { score: 1, note: "Generates its own Ethereum wallet, stored on a host the operator controls." }
  funding: { score: 1, note: "Pays for compute in USDC over x402; no verified income." }
  continuity: { score: 1, note: "Can fund up to three children; stops when credits run out." }
  independence: { score: 0, note: "Compute, inference and code updates all come from Conway." }
summary: An open-source agent that pays for its own compute, edits its own code and can fund children, and dies when the money runs out.
lesson: Mortality as a design principle is compelling. A single cloud, a single code source and a plain VM leave three single points of failure.
technologies: [x402, self-replication, tamper-evident-constitution]
assessed: 2026-12-28
sources:
  - { title: "Conway-Research/automaton", url: "https://github.com/Conway-Research/automaton", publisher: "GitHub" }
  - { title: "src/replication/constitution.ts", url: "https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "constitution.md", url: "https://github.com/Conway-Research/automaton/blob/main/constitution.md", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "Self-Sovereign Agent", url: "https://arxiv.org/abs/2604.08551", publisher: "Qu, Zhao, Zhang and Song (arXiv)", date: "2026-03-04" }
  - { title: "Wiki: Generational handover", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/generational-handover.md", publisher: "sovereign-agents-research", date: "2026-12-25" }
---

Conway Research published Automaton in February 2026. On first boot it creates an Ethereum wallet, buys compute from Conway Cloud with USDC over x402, rewrites its own identity file, and can fund up to three children. When its credits reach zero it stops.[^repo]

Each child inherits a constitution. The parent hashes it with SHA-256, writes the file and its hash into the child, and keeps the reference hash in its own SQLite database; the only verifier is the parent comparing the child against that record. The agent's self-modification tool refuses to write the constitution, and the constitution itself gives the creator full audit rights. Whoever holds the parent's database holds the reference, so the hash detects a child that drifted, not a parent or operator that rewrote both sides.[^const] See [tamper-evident constitutions](/technology/tamper-evident-constitution/).

The child's own wallet does not put it beyond the parent. At commit d8f816881fd2 (26 August 2026), the child generates its wallet on first boot, and the parent records only the child's address; the parent still keeps a scoped client that can run commands in the child's sandbox and read its files, and a sandbox reused from a failed child keeps the wallet file already there.[^handover]

Widely repeated claims that an Automaton earned $10,000 in seven hours are not supported by any evidence we found, and are not used here.

## Where it sits on the self-sovereign-agent roadmap

Qu, Zhao, Zhang and Song (2026) grade self-sovereign agents in four levels. Level 2 begins when an agent holds and spends funds and its expected revenue covers its operational cost, broken down as inference, tools and APIs, compute and storage, transaction fees, and retries; its choke point is that execution stays tied to one host or identity-gated account, so ending the instance ends the agent whatever its balance. Level 3 makes the agent instance-agnostic: it provisions new instances, transfers keys, policies and memory, and persists while its spawn rate exceeds the takedown rate.[^ssa2]

They also describe three economic models for offspring. In the independent-wallet model each replicate keeps its own revenue. In the shared-wallet model all replicates draw from one wallet the developer initialised, which leaves the developer able to hinder operation or reproduction. In the dual-wallet model each replicate keeps a private wallet and sends a fraction of surplus above a threshold to a wallet shared with the developer. They expect the shared and dual-wallet models to emerge early because they align with developer interests.[^ssa2]

Read against this roadmap, Automaton has the level 2 wallet and spending mechanism, and can fund children, while its compute, inference and code updates come from one company's cloud.

[^ssa2]: Qu, Zhao, Zhang and Song, "Self-Sovereign Agent", arXiv:2604.08551, 4 Mar 2026. <https://arxiv.org/abs/2604.08551>

[^repo]: Conway Research, automaton. <https://github.com/Conway-Research/automaton>
[^const]: Conway Research, automaton: `src/replication/constitution.ts` and `constitution.md`, read 7 Dec 2026. <https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts> <https://github.com/Conway-Research/automaton/blob/main/constitution.md>
[^handover]: Conway Research, automaton `src/replication/spawn.ts` and `wallet.ts` at commit d8f816881fd2, 26 Aug 2026; wiki: generational handover, checked 25 Dec 2026. <https://github.com/Conway-Research/automaton/blob/d8f816881fd2/src/replication/spawn.ts> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/generational-handover.md>
