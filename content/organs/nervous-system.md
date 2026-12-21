---
title: Nervous system
order: 6
role: Presence and communication. A name others can find, and connections no one can cut.
axes: [independence, continuity]
must:
  - Hold an identity that is a key, not an account on someone else's platform.
  - Publish and receive messages over many relays, so no single server can silence it.
  - Reach peers by public key regardless of IP address, NAT or host.
threat: Account suspension, DNS seizure, relay censorship and recovery-path takeover of platform accounts.
options:
  - name: Nostr identity and relays
    maturity: production
    note: Identity is a keypair; posts are signed events replicated across independent relays.
    technology: nostr-blossom
  - name: Dial-by-key transport (iroh)
    maturity: production
    note: Connects to a peer by public key with hole-punching and relay fallback.
    technology: p2p-transport
  - name: Onion services
    maturity: production
    note: A Tor onion address is derived from a key and hides the server's location.
    technology: p2p-transport
unsolved: Reach. The audiences and customers an organism needs still live on platforms that can suspend it. TEE_HEE_HE held its own X account, and its source repository was later blocked by GitHub.
technologies: [nostr-blossom, p2p-transport]
verified: 2026-12-21
sources:
  - { title: "GitHub API: tee-he-he/err_err_ttyl (access blocked, reason tos, 24 Jan 2025)", url: "https://api.github.com/repos/tee-he-he/err_err_ttyl", publisher: "GitHub" }
  - { title: "NIP-01: Basic protocol flow", url: "https://github.com/nostr-protocol/nips/blob/master/01.md", publisher: "Nostr NIPs" }
  - { title: "iroh", url: "https://github.com/n0-computer/iroh", publisher: "n0" }
  - { title: "Setting Your Pet Rock Free", url: "https://nousresearch.com/setting-your-pet-rock-free", publisher: "Nous Research / Teleport", date: "2024-10" }
  - { title: "NostrAgent: A Decentralized Identity and Delegation Architecture for Sovereign Agentic Systems", url: "https://arxiv.org/abs/2609.22944", publisher: "University of Southern Denmark (arXiv)", date: "2026-09-19" }
  - { title: "AI Agents with Decentralized Identifiers and Verifiable Credentials", url: "https://arxiv.org/abs/2511.02841", publisher: "arXiv", date: "2025-11" }
  - { title: "The Cost of Stability: Deanonymizing Onion Services Long-Lived Introduction Circuits", url: "https://arxiv.org/abs/2609.33831", publisher: "arXiv", date: "2026" }
  - { title: "Hello, won't you tell me your name?: Investigating Anonymity Abuse in IPFS", url: "https://arxiv.org/abs/2506.04307", publisher: "arXiv", date: "2025" }
---

A platform account is a leash. Whoever can reset the password can speak as the organism, and whoever can suspend the account can silence it.

**Identity as a key.** On Nostr, an identity is a public key and every post is an event signed by it, published to any number of independent relays.[^nip01] No relay can impersonate the organism, and no single relay can silence it. Keys can be split with FROST so that the identity itself is a quorum of the organism's bodies.

**Connections by key.** iroh connects peers by public key, punching through NATs and falling back to relays, so an organism can move between hosts without its peers noticing.[^iroh]

**Platform accounts are a liability.** TEE_HEE_HE took exclusive control of an X account by changing every credential from inside its enclave and stripping every recovery path.[^pet] It showed that an AI can hold a platform account; it also showed how much work it takes to stop a human from reclaiming one.

**Identity, delegation and payment on one relay network.** NostrAgent (September 2026) puts five capabilities on Nostr relays with three custom event kinds: identity declarations (Kind 38100) signed with BIP-340 Schnorr signatures and carrying pre-rotation commitments, so a key can be rotated to a successor committed in advance; scoped delegation chains (Kind 38101) in which every hop verifiably narrows the granted capabilities; and peer attestations (Kind 38102) forming a trust graph, with L402 binding payment to agent identity. Relays are treated as replaceable transport rather than a root of trust, and every authorisation decision can be replayed offline from signed events. The prototype showed sub-millisecond offline verification and delegation chains whose verification cost grows linearly with length.[^nostragent] Pre-rotation matters for an organism: a stolen key can be replaced by the committed successor without asking a registrar.

**Identity vouched by others.** A 2025 framework gives each agent a self-sovereign identity based on decentralised identifiers and verifiable credentials issued by trusted parties, so agents meeting for the first time can establish differentiated trust across organisational boundaries.[^didvc] The difference from NostrAgent is where trust starts: credentials lean on issuers, while a key-based identity leans on the key and on peers.

**The cost of a stable address.** An organism that wants to be reachable without revealing where it runs can use a Tor onion service. A 2026 study shows the price of stability: ordinary client circuits last about 10 minutes, but onion services keep introduction circuits fixed for 18–24 hours, and an adaptive adversary observing one Tor relay at a time used that to locate a self-operated onion service. Across nine end-to-end experiments on the live Tor network the attack reconstructed the full circuit every time, with an estimated median time of 2.2 hours. The authors propose periodically rebuilding internal introduction circuits without changing what the service advertises.[^onion] A reachable, stable presence leaks more than a moving one.

**Content that stays up because anyone can pin it.** A 2025 study of IPFS found that pinning services and public gateways had no mechanism to assess content, so content uploaded once could remain available through the ecosystem.[^ipfsanon] For an organism's public artifacts, mirrors and pins held by parties it does not control are what keep them reachable.

[^nostragent]: Larsen and Moghaddam, "NostrAgent", arXiv:2609.22944, 19 Sep 2026. <https://arxiv.org/abs/2609.22944>
[^didvc]: "AI Agents with Decentralized Identifiers and Verifiable Credentials", arXiv:2511.02841, 2025. <https://arxiv.org/abs/2511.02841>
[^onion]: "The Cost of Stability: Deanonymizing Onion Services Long-Lived Introduction Circuits", arXiv:2609.33831, 2026. <https://arxiv.org/abs/2609.33831>
[^ipfsanon]: "Hello, won't you tell me your name?: Investigating Anonymity Abuse in IPFS", arXiv:2506.04307, 2025. <https://arxiv.org/abs/2506.04307>

[^nip01]: Nostr NIP-01. <https://github.com/nostr-protocol/nips/blob/master/01.md>
[^iroh]: n0, iroh. <https://github.com/n0-computer/iroh>
[^pet]: Nous Research and Teleport, "Setting Your Pet Rock Free", Oct 2024. <https://nousresearch.com/setting-your-pet-rock-free>
