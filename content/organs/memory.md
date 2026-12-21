---
title: Memory
order: 7
role: State. What the organism knows and has done, kept so that death is not final.
axes: [continuity, privacy]
must:
  - Seal state so only the organism's own attested code can read it.
  - Back up encrypted state to storage no single provider controls.
  - Rehydrate on a new body after the old one dies, without creating a twin.
  - Resist poisoning of what it remembers.
threat: Loss of a single host, a storage provider deleting data, a stolen sealing key, and poisoned memories that steer behaviour.
options:
  - name: Enclave-sealed state with keys from an on-chain KMS
    maturity: early
    note: dstack derives sealing keys per app; with an on-chain KMS the release policy is a contract, not an operator.
    technology: threshold-keys
  - name: Content-addressed blob storage across many servers
    maturity: production
    note: Blossom stores signed, hash-addressed blobs on any number of independent servers.
    technology: nostr-blossom
  - name: Constitution pinned by hash
    maturity: experimental
    note: Conway Automaton hashes each child's constitution, but the reference hash lives in the parent's database. No published agent refuses to act on a changed constitution.
    technology: tamper-evident-constitution
unsolved: Safe migration. Restoring sealed state onto a new body while proving that the old body is gone (anti-twin) has no working implementation for TEE agents.
technologies: [threshold-keys, nostr-blossom, tamper-evident-constitution]
verified: 2026-12-21
sources:
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "Blossom", url: "https://github.com/hzrd149/blossom", publisher: "GitHub" }
  - { title: "dstack", url: "https://github.com/Dstack-TEE/dstack", publisher: "GitHub" }
  - { title: "src/replication/constitution.ts", url: "https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts", publisher: "Conway Research", date: "2026-12-07" }
  - { title: "Rekor log API", url: "https://rekor.sigstore.dev/api/v1/log", publisher: "Sigstore", date: "2026-12-07" }
  - { title: "A Quarter In, A Quarter-Million Out: 10 Years of Emulation at Internet Archive", url: "https://blog.archive.org/2023/09/20/a-quarter-in-a-quarter-million-out-10-years-of-emulation-at-internet-archive/", publisher: "Internet Archive", date: "2023-09-20" }
  - { title: "Character Card V2 specification", url: "https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md", publisher: "GitHub" }
  - { title: "History Is Not Memory", url: "https://philarchive.org/archive/YUAHIN", publisher: "PhilArchive", date: "2026-10" }
  - { title: "Wiki: Resurrection from archives", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/resurrection-from-archives.md", publisher: "sovereign-agents-research", date: "2026-12-19" }
  - { title: "MemGPT: Towards LLMs as Operating Systems", url: "https://arxiv.org/abs/2310.08560", publisher: "arXiv", date: "2023-10" }
  - { title: "A-MEM: Agentic Memory for LLM Agents", url: "https://arxiv.org/abs/2502.12110", publisher: "arXiv", date: "2025-10-08" }
  - { title: "Generative Agents: Interactive Simulacra of Human Behavior", url: "https://arxiv.org/abs/2304.03442", publisher: "ACM UIST (arXiv)", date: "2023" }
  - { title: "Multi-Agent Memory from a Computer Architecture Perspective", url: "https://arxiv.org/abs/2603.10062", publisher: "arXiv", date: "2026-03-30" }
  - { title: "Governed Shared Memory for Multi-Agent LLM Systems", url: "https://arxiv.org/abs/2606.24535", publisher: "arXiv", date: "2026" }
  - { title: "ROTE: Rollback Protection for Trusted Execution", url: "https://eprint.iacr.org/2017/048", publisher: "IACR ePrint", date: "2017" }
  - { title: "CVM-Store: A Secure Storage System for Confidential Virtual Machines", url: "https://arxiv.org/abs/2610.34560", publisher: "TU Munich (arXiv)", date: "2026-10-25" }
  - { title: "Reinforcing Secure Live Migration through Verifiable State Management", url: "https://arxiv.org/abs/2509.05150", publisher: "University of Trento (arXiv)", date: "2025-09-05" }
  - { title: "GhostServe: A Lightweight Checkpointing System in the Shadow for Fault-Tolerant LLM Serving", url: "https://arxiv.org/abs/2605.00831", publisher: "arXiv", date: "2026-03-26" }
  - { title: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", url: "https://arxiv.org/abs/2205.15359", publisher: "arXiv", date: "2022" }
  - { title: "LogAct: Enabling Agentic Reliability via Shared Logs", url: "https://arxiv.org/abs/2604.07988", publisher: "arXiv", date: "2026" }
---

An organism that cannot restore itself is one hardware failure from death. Memory is what makes a new body the same organism.

**Sealing keys are the weak point.** Data sealed in an enclave is only as safe as the key that seals it. When Phala's legacy KMS root key was stolen on 5 November 2026, Phala warned that the attacker "can derive anything derived from it, indefinitely", and that migration "does not revoke that copy".[^phala] Apps whose keys came from the on-chain KMS were unaffected.

**Storage without a landlord.** Blossom stores blobs addressed by their SHA-256 hash on any number of servers. A copy fetched from any of them can be verified, so no single server can alter or hold the organism's state hostage.[^blossom]

**One live copy.** Restoring from backup creates a second instance unless the old one is provably gone. Two instances with the same keys can double-spend and contradict each other. No deployed TEE agent yet proves to counterparties that only one copy is alive.

**The inherited rules are only as fixed as their checker.** A constitution is the part of memory every body starts from. Conway Automaton hashes the constitution it gives each child, but stores the reference hash in the parent's own database, so whoever holds the parent can change both.[^conway] Sigstore's Rekor log held over four billion entries on 7 December 2026 and makes a rewrite visible; it does not refuse one.[^rekor] A constitution binds only when peers pin its genesis hash and the running agent refuses on mismatch. See [tamper-evident constitutions](/technology/tamper-evident-constitution/).

**Coming back from an archive.** Pieces of a resurrection already work on their own. By 20 September 2023 the Internet Archive had more than 250,000 pieces of software that run in the browser with one click, each an application image plus an emulator. A Character Card V2 file reloads a persona from prompt text; its required fields hold no weight hash and no key, and the chat history lives separately in the app. A learning agent's past sits in more than one file. In a preprint from October 2026, Yuan ran a language agent over 42 sessions: a full copy of its state, resumed in a new process, wrote byte-identical state files, while memory alone disagreed with the full agent on 55% of early items, and weights alone answered 95% of early items against 37% for a fresh agent but could not report whose preferences they held. As of 19 December 2026, no published case was found of an agent whose weights, logs, spec and keys came back from an archive the operator does not control.[^archive]

**Memory as a hierarchy the mind manages itself.** MemGPT (2023) treats the model's context window as RAM and external storage as disk. Its prompt is split into read-only system instructions, a working context, and a FIFO queue of recent messages; when the prompt passes a warning level (for example 70% of the window) the system tells the model, and the model itself calls functions to page information in and out of external storage. On a deep memory retrieval task, asking about something said in an earlier conversation session, MemGPT beat fixed-context baselines, and it was the only approach that consistently solved a nested key-value retrieval task that needs several lookups chained together.[^memgpt] For an organism this is the difference between remembering what fits in one prompt and remembering a life.

**Memory that organises itself.** A-MEM (2025) stores each memory as a note with a generated description, keywords and tags, links related notes the way the Zettelkasten note method does, and updates the description of older notes when new ones arrive. It reports about 1,200 tokens per memory operation, an 85–93% reduction against baselines such as MemGPT at about 16,900 tokens, under $0.0003 per operation on commercial APIs, and average processing of 5.4 seconds with GPT-4o-mini or 1.1 seconds with a local Llama 3.2 1B on one GPU.[^amem] Memory cost is part of metabolism: an organism that re-reads its whole history every turn pays rent on its own past.

**Reflection turns records into judgement.** The Generative Agents architecture (Park et al., 2023) keeps a memory stream of observations, retrieves by recency, importance and relevance, and periodically writes higher-level reflections derived from those memories back into the stream. Ablations showed observation, planning and reflection each contributed to believable behaviour.[^genagents] A restored organism that keeps its logs but loses its reflections wakes up with facts and without conclusions.

**Many bodies, one memory.** Two 2026 papers treat shared memory across agents as a systems problem. One frames multi-agent memory as computer architecture, separating shared from distributed memory, proposing an I/O, cache and memory hierarchy, and naming memory consistency across agents as the most pressing open problem, with gaps in cache sharing and structured access control.[^mam] The other names four failure modes of fleet memory: unauthorised leakage, stale propagation, contradictions that persist, and provenance collapse. Its prototype reconstructed all 50 depth-four derivation chains with the correct writer identity at sub-second per-hop latency.[^gsm] For an organism with several bodies, consistency is the memory form of the one-live-copy problem: two bodies that remember different pasts are two organisms.

**Rollback: the host can hand back yesterday.** A confidential VM protects data while it is in use, but its disks sit outside that boundary, so a host can replay an older, correctly encrypted snapshot. ROTE (2017) showed that a single platform cannot efficiently prevent rollback, and built a distributed counter across assisting enclaves; the only way to roll back one enclave was to reset every participating platform to its initial state. Its state updates took 1–2 ms on a low-latency network, against 80–250 ms for a write to SGX's own non-volatile counters, which also wear out after limited writes.[^rote] CVM-Store (October 2026) targets SEV-SNP, TDX and Arm CCA machines, whose storage I/O passes through unencrypted bounce buffers. It adds confidentiality, integrity and freshness through a userspace I/O engine and an asynchronous trusted counter service with epoch batching, reaching within about 1% (writes) and 1–19% (reads) of raw NVMe bandwidth for large objects, with a counter interval of 1–281 ms that trades performance against the size of the rollback window.[^cvmstore]

**Moving without cloning.** Live migration of a trusted workload raises replay, rollback and cloning risks: a host can resume the same saved state twice. TALOS (September 2025), prototyped on Intel SGX with Gramine and on RISC-V Keystone, adds verifiable state management and clone-aware migration semantics; its proof-of-execution mechanism added 1.57% overhead.[^talos] CTR (2022) adds checkpoint, transfer and restore to in-process enclaves such as SGX without hardware changes, with migration latency growing linearly with enclave size and dominated by creating the destination enclave.[^ctr] A lighter form of checkpointing protects the working memory of inference itself: GhostServe (2026) checkpoints the key-value cache of long-running LLM serving so a fault does not discard the whole session.[^ghostserve]

**A log as the organism's spine.** LogAct (2026) makes each agent a state machine over a shared log: actions appear in the log before they run, separate voters can stop them before execution, and a crashed agent recovers from the log. The paper reports efficient, correct recovery and semantic recovery, where the agent reads its own history with the model to decide how to resume.[^logact] An append-only log that several bodies share is a natural place to record which body is live.

[^memgpt]: Packer et al., "MemGPT: Towards LLMs as Operating Systems", arXiv:2310.08560, 2023. <https://arxiv.org/abs/2310.08560>
[^amem]: Xu et al., "A-MEM: Agentic Memory for LLM Agents", arXiv:2502.12110, 2025. <https://arxiv.org/abs/2502.12110>
[^genagents]: Park et al., "Generative Agents: Interactive Simulacra of Human Behavior", arXiv:2304.03442, 2023. <https://arxiv.org/abs/2304.03442>
[^mam]: Yu et al., "Multi-Agent Memory from a Computer Architecture Perspective", arXiv:2603.10062, 2026. <https://arxiv.org/abs/2603.10062>
[^gsm]: "Governed Shared Memory for Multi-Agent LLM Systems", arXiv:2606.24535, 2026. <https://arxiv.org/abs/2606.24535>
[^rote]: Matetic et al., "ROTE: Rollback Protection for Trusted Execution", IACR ePrint 2017/048. <https://eprint.iacr.org/2017/048>
[^cvmstore]: Sommer, Misono, Stavrakakis and Bhatotia, "CVM-Store", arXiv:2610.34560, 25 Oct 2026. <https://arxiv.org/abs/2610.34560>
[^talos]: "Reinforcing Secure Live Migration through Verifiable State Management" (TALOS), arXiv:2509.05150, 5 Sep 2025. <https://arxiv.org/abs/2509.05150>
[^ctr]: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", arXiv:2205.15359, 2022. <https://arxiv.org/abs/2205.15359>
[^ghostserve]: "GhostServe: A Lightweight Checkpointing System in the Shadow for Fault-Tolerant LLM Serving", arXiv:2605.00831, 2026. <https://arxiv.org/abs/2605.00831>
[^logact]: "LogAct: Enabling Agentic Reliability via Shared Logs", arXiv:2604.07988, 2026. <https://arxiv.org/abs/2604.07988>

[^archive]: Jason Scott, Internet Archive, 20 Sep 2023; Character Card V2 spec; Yuan, "History Is Not Memory", preprint, Oct 2026; wiki: resurrection from archives, checked 19 Dec 2026. <https://blog.archive.org/2023/09/20/a-quarter-in-a-quarter-million-out-10-years-of-emulation-at-internet-archive/> <https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md> <https://philarchive.org/archive/YUAHIN> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/resurrection-from-archives.md>

[^conway]: Conway Research, automaton, `src/replication/constitution.ts`, read 7 Dec 2026. <https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts>
[^rekor]: Sigstore, Rekor log API, read 7 Dec 2026. <https://rekor.sigstore.dev/api/v1/log>
[^phala]: Phala, "Phala November Detailed Incident Report", 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>

[^blossom]: Blossom specification. <https://github.com/hzrd149/blossom>
