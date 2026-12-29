---
title: Nostr and Blossom
order: 6
summary: An identity that is a key, messages replicated across independent relays, and files stored by hash on any number of servers.
maturity: production
verdict: The best available presence layer for an organism that must not be deplatformed; reach is smaller than on mainstream platforms.
components:
  - { name: "Nostr", what: "Signed events published to independent relays; identity is a secp256k1 key.", maturity: production, url: "https://github.com/nostr-protocol/nips" }
  - { name: "Blossom", what: "Blob storage addressed by SHA-256, authorised with Nostr keys, mirrored across servers.", maturity: early, url: "https://github.com/hzrd149/blossom" }
  - { name: "FROSTR", what: "Threshold signing for a Nostr identity, so no single body holds the whole key.", maturity: early, url: "https://frostr.org/" }
  - { name: "ContextVM", what: "Bridges Model Context Protocol (MCP) JSON-RPC over Nostr relays so agents expose and call tools by keypair with no domain or open port.", maturity: early, url: "https://github.com/ContextVM/sdk" }
  - { name: "NIP-90 Data Vending Machines (NostrDVM)", what: "Open Nostr job market protocol and Python framework for agents buying and selling metered tasks over relays.", maturity: early, url: "https://github.com/believethehype/nostrdvm" }
organs: [nervous-system, memory, reproduction]
verified: 2026-12-21
sources:
  - { title: "Storj simplified pricing", url: "https://storj.dev/dcs/pricing/simplified", publisher: "Storj", date: "2026-07-15" }
  - { title: "Hyphanet documentation", url: "https://www.hyphanet.org/pages/documentation.html", publisher: "Hyphanet" }
  - { title: "Horcrux", url: "https://github.com/AlloySecureGroup/Horcrux", publisher: "GitHub", date: "2026-08-11" }
  - { title: "Storj file repair", url: "https://storj.dev/learn/concepts/file-repair", publisher: "Storj" }
  - { title: "Tahoe-LAFS: about", url: "https://tahoe-lafs.readthedocs.io/en/latest/about-tahoe.html", publisher: "Tahoe-LAFS" }
  - { title: "Swarm erasure coding", url: "https://docs.ethswarm.org/docs/concepts/DISC/erasure-coding/", publisher: "Ethswarm" }
  - { title: "NIP-01: Basic protocol flow", url: "https://github.com/nostr-protocol/nips/blob/master/01.md", publisher: "Nostr NIPs" }
  - { title: "Blossom", url: "https://github.com/hzrd149/blossom", publisher: "GitHub" }
  - { title: "NostrAgent: A Decentralized Identity and Delegation Architecture for Sovereign Agentic Systems", url: "https://arxiv.org/abs/2609.22944", publisher: "University of Southern Denmark (arXiv)", date: "2026-09-19" }
  - { title: "Hello, won't you tell me your name?: Investigating Anonymity Abuse in IPFS", url: "https://arxiv.org/abs/2506.04307", publisher: "arXiv", date: "2025" }
  - { title: "An Empirical Analysis of the Nostr Social Network: Decentralization, Availability, and Replication Overhead", url: "https://arxiv.org/abs/2402.05709", publisher: "arXiv", date: "2025-09" }
  - { title: "NostrAgent: A Decentralized Identity and Delegation Architecture for Sovereign Agentic Systems", url: "https://arxiv.org/abs/2609.22944", publisher: "arXiv", date: "2026-09-19" }
  - { title: "NIP-XX: ContextVM, MCP JSON-RPC over Nostr (PR #2246)", url: "https://github.com/nostr-protocol/nips/pull/2246", publisher: "GitHub", date: "2026-12" }
---

## What it is

Nostr is a protocol of signed events. A user is a public key; a post is an event signed by that key and sent to any relays the user chooses. Relays only store and forward; they cannot forge events.[^nip01] Blossom adds files: blobs are stored and fetched by their SHA-256 hash, so a copy from any server can be checked against its address.[^blossom]

## Why it matters to an organism

It gives the organism a name no company can revoke and a way to publish, receive payments and requests, and distribute its own code and backups across servers run by strangers. Combined with FROST, the identity itself can be a quorum of the organism's bodies.

## Coded shares

Blossom mirrors whole blobs. Erasure coding stores pieces instead, so any k of n rebuild the file. Storj documents 29 of 80 pieces, and its pricing (updated 15 July 2026) is $7/TB a month for storage and $7/TB egress with a $5 monthly floor; Tahoe-LAFS defaults to 3 of 10 shares, with its latest release dated 19 December 2024; Hyphanet keeps or deletes files depending on how popular they are. Swarm's Strong profile adds 19.6% parity chunks. In each case the thing that names the shares (a Storj access grant, a Tahoe read-cap, a Hyphanet key, an agent skill's state file) is a single root. No published agent has resumed from shares after losing that capability.[^coded]

## Limits

Relays can drop events and servers can delete blobs, so redundancy has to be paid for. The audience is a fraction of mainstream social platforms.

## Identity and delegation as signed events

NostrAgent (September 2026) builds agent identity, delegation, peer trust, discovery and payment on Nostr relays using three event kinds.[^nostragent2]

| Event kind | Carries | Property for the organism |
|---|---|---|
| 38100 | Identity declaration, BIP-340 Schnorr signature, pre-rotation commitment | The key can be rotated to a successor committed in advance, so a compromised key does not end the identity. |
| 38101 | Scoped delegation chain | Every hop verifiably narrows the capabilities granted, so a sub-agent cannot hold more authority than it was given. |
| 38102 | Peer attestation | A trust graph between agents, built to deter Sybil identities. |

Payments are bound to identity with L402. The design treats relays as substitutable transport rather than a trust root, and every authorisation decision can be replayed offline from the signed events. Its Python prototype showed sub-millisecond offline verification and verification cost growing linearly with delegation-chain length.[^nostragent2] For an organism this turns Nostr from a publishing channel into a place where its identity, the authority it grants to its own bodies and its payments share one key history.

## Persistence of content

Blossom keeps a blob alive only while some server stores it. On IPFS the same question is answered by pinning: a 2025 study found that pinning services and public gateways had no mechanism to assess what they stored, and that content could stay available through the ecosystem after being uploaded once.[^ipfs2] Availability of an organism's code, weights and backups depends on how many independent parties keep a copy, which is a cost the organism must budget for.

## Measured relays and replication

Wei and Tyson carried out a large-scale measurement of Nostr relays and post replication. They collected 911 relays that had been online at least once between 1 July and 31 December 2023 and retrieved event data from 712 of them.[^nostrmeas]

| Measure | Value |
|---|---|
| Relays spread across | 44 countries and 151 autonomous systems |
| Share of relays in any one country or AS | No more than 25% |
| Relays each hosting more than 5% of global posts | 178 (25%) |
| Relays available more than 99% of the time (Oct–Dec 2023) | 50% |
| Relays down more than 40% of the time | About 20% |
| Dead relays (offline more than a week and still offline at the end) | 132 |
| Free relays estimated to receive donations | 5% (the study estimates 95% do not) |

The authors find Nostr more decentralised than Fediverse applications, with relay availability a challenge linked to financial sustainability, especially for free relays. Replication across relays improves censorship resistance but adds significant overhead, and they propose limiting the number of replicas and reducing retrieval overhead, which in simulation reduced overhead without hurting availability.[^nostrmeas]

For an organism, the numbers point to a practical rule: copy state to several relays in different networks, and expect some of them to disappear. Paid relays with admission fees are one way relays cover costs; the study notes that 15% of relays charged more than 10,000 satoshis.[^nostrmeas]

[^nostrmeas]: Wei and Tyson, "An Empirical Analysis of the Nostr Social Network", arXiv:2402.05709, 2025. <https://arxiv.org/abs/2402.05709>

[^nostragent2]: Larsen and Moghaddam, "NostrAgent", arXiv:2609.22944, 19 Sep 2026. <https://arxiv.org/abs/2609.22944>
[^ipfs2]: "Hello, won't you tell me your name?: Investigating Anonymity Abuse in IPFS", arXiv:2506.04307, 2025. <https://arxiv.org/abs/2506.04307>

[^nip01]: NIP-01. <https://github.com/nostr-protocol/nips/blob/master/01.md>
[^blossom]: Blossom. <https://github.com/hzrd149/blossom>
[^coded]: Storj file repair, FAQ and pricing; Tahoe-LAFS about page and PyPI release 1.20.0; Hyphanet documentation; Swarm erasure-coding docs; AlloySecureGroup/Horcrux; checked 13 Dec 2026. <https://storj.dev/learn/concepts/file-repair> <https://storj.dev/dcs/pricing/simplified> <https://tahoe-lafs.readthedocs.io/en/latest/about-tahoe.html> <https://www.hyphanet.org/pages/documentation.html> <https://docs.ethswarm.org/docs/concepts/DISC/erasure-coding/> <https://github.com/AlloySecureGroup/Horcrux>
