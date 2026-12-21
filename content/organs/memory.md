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
verified: 2026-12-19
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
---

An organism that cannot restore itself is one hardware failure from death. Memory is what makes a new body the same organism.

**Sealing keys are the weak point.** Data sealed in an enclave is only as safe as the key that seals it. When Phala's legacy KMS root key was stolen on 5 November 2026, Phala warned that the attacker "can derive anything derived from it, indefinitely", and that migration "does not revoke that copy".[^phala] Apps whose keys came from the on-chain KMS were unaffected.

**Storage without a landlord.** Blossom stores blobs addressed by their SHA-256 hash on any number of servers. A copy fetched from any of them can be verified, so no single server can alter or hold the organism's state hostage.[^blossom]

**One live copy.** Restoring from backup creates a second instance unless the old one is provably gone. Two instances with the same keys can double-spend and contradict each other. No deployed TEE agent yet proves to counterparties that only one copy is alive.

**The inherited rules are only as fixed as their checker.** A constitution is the part of memory every body starts from. Conway Automaton hashes the constitution it gives each child, but stores the reference hash in the parent's own database, so whoever holds the parent can change both.[^conway] Sigstore's Rekor log held over four billion entries on 7 December 2026 and makes a rewrite visible; it does not refuse one.[^rekor] A constitution binds only when peers pin its genesis hash and the running agent refuses on mismatch. See [tamper-evident constitutions](/technology/tamper-evident-constitution/).

**Coming back from an archive.** Pieces of a resurrection already work on their own. By 20 September 2023 the Internet Archive had more than 250,000 pieces of software that run in the browser with one click, each an application image plus an emulator. A Character Card V2 file reloads a persona from prompt text; its required fields hold no weight hash and no key, and the chat history lives separately in the app. A learning agent's past sits in more than one file. In a preprint from October 2026, Yuan ran a language agent over 42 sessions: a full copy of its state, resumed in a new process, wrote byte-identical state files, while memory alone disagreed with the full agent on 55% of early items, and weights alone answered 95% of early items against 37% for a fresh agent but could not report whose preferences they held. As of 19 December 2026, no published case was found of an agent whose weights, logs, spec and keys came back from an archive the operator does not control.[^archive]

[^archive]: Jason Scott, Internet Archive, 20 Sep 2023; Character Card V2 spec; Yuan, "History Is Not Memory", preprint, Oct 2026; wiki: resurrection from archives, checked 19 Dec 2026. <https://blog.archive.org/2023/09/20/a-quarter-in-a-quarter-million-out-10-years-of-emulation-at-internet-archive/> <https://github.com/malfoyslastname/character-card-spec-v2/blob/main/spec_v2.md> <https://philarchive.org/archive/YUAHIN> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/resurrection-from-archives.md>

[^conway]: Conway Research, automaton, `src/replication/constitution.ts`, read 7 Dec 2026. <https://github.com/Conway-Research/automaton/blob/main/src/replication/constitution.ts>
[^rekor]: Sigstore, Rekor log API, read 7 Dec 2026. <https://rekor.sigstore.dev/api/v1/log>
[^phala]: Phala, "Phala November Detailed Incident Report", 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>

[^blossom]: Blossom specification. <https://github.com/hzrd149/blossom>
