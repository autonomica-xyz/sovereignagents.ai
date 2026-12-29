---
title: Bitcoin, Lightning and L402
order: 3
summary: Bitcoin as the reserve no issuer can freeze, Lightning for instant small payments, and L402 so that a machine can pay for an API call with no account.
maturity: production
verdict: The most censorship-resistant way for an organism to hold and spend money today; the limit is how few services sell over it.
components:
  - { name: "Lightning Network", what: "Off-chain Bitcoin payment channels for instant, low-fee payments.", maturity: production, url: "https://docs.lightning.engineering/" }
  - { name: "L402", what: "HTTP 402 with a Lightning invoice and a macaroon; pay the invoice, present the preimage, get access.", maturity: production, url: "https://docs.lightning.engineering/the-lightning-network/l402" }
  - { name: "Nostr Wallet Connect (NIP-47)", what: "Lets an agent ask a separate wallet to pay over encrypted Nostr messages, with spending limits per connection.", maturity: production, url: "https://github.com/nostr-protocol/nips/blob/master/47.md" }
  - { name: "pi402", what: "A Lightning Labs extension that lets a coding agent pay for inference in bitcoin over Lightning, with no account or API key.", maturity: early, url: "https://lightning.engineering/posts/2026-11-12-pi-402/" }
  - { name: "lightning-agent-tools", what: "Lightning Labs open-source skills and MCP server for running nodes, paying L402 APIs, and hosting paid endpoints.", maturity: early, url: "https://github.com/lightninglabs/lightning-agent-tools" }
  - { name: "Alby Hub and Alby MCP", what: "Self-hosted Lightning node with NIP-47 NWC spending budgets and an MCP server for agent wallets.", maturity: production, url: "https://github.com/getAlby/hub" }
  - { name: "phoenixd", what: "Headless self-custodial Lightning daemon with automated channel management over an HTTP API.", maturity: production, url: "https://github.com/ACINQ/phoenixd" }
  - { name: "402-mcp", what: "Independent MCP client letting agents discover, pay for, and consume both L402 and x402 endpoints.", maturity: early, url: "https://github.com/forgesworn/402-mcp" }
organs: [metabolism]
verified: 2026-12-21
sources:
  - { title: "L402", url: "https://docs.lightning.engineering/the-lightning-network/l402", publisher: "Lightning Labs" }
  - { title: "Announcing pi402", url: "https://lightning.engineering/posts/2026-11-12-pi-402/", publisher: "Lightning Labs", date: "2026-11-12" }
  - { title: "NIP-47: Nostr Wallet Connect", url: "https://github.com/nostr-protocol/nips/blob/master/47.md", publisher: "Nostr NIPs" }
  - { title: "Dollynator", url: "https://github.com/Tribler/Dollynator", publisher: "TU Delft Tribler lab" }
  - { title: "NostrAgent: A Decentralized Identity and Delegation Architecture for Sovereign Agentic Systems", url: "https://arxiv.org/abs/2609.22944", publisher: "University of Southern Denmark (arXiv)", date: "2026-09-19" }
  - { title: "SoK: Payment Channel Networks", url: "https://arxiv.org/abs/2407.20968", publisher: "arXiv", date: "2024-07" }
  - { title: "On the Lifecycle of a Lightning Network Payment Channel", url: "https://arxiv.org/abs/2409.15930", publisher: "arXiv", date: "2024-09-24" }
  - { title: "An Empirical Analysis of Privacy in the Lightning Network", url: "https://arxiv.org/abs/2003.12470", publisher: "arXiv", date: "2020-03" }
  - { title: "An empirical study of availability and reliability properties of the Bitcoin Lightning Network", url: "https://arxiv.org/abs/2006.14358", publisher: "arXiv", date: "2020-06-25" }
  - { title: "How to Charge Lightning: The Economics of Bitcoin Transaction Channels", url: "https://arxiv.org/abs/1712.10222", publisher: "arXiv", date: "2017-12" }
  - { title: "An Exposition of Pathfinding Strategies Within Lightning Network Clients", url: "https://arxiv.org/abs/2410.13784", publisher: "arXiv", date: "2024-10" }
  - { title: "Enabling Threshold Custody for the Lightning Network with Nested Threshold Multi-Signatures", url: "https://arxiv.org/abs/2608.20705", publisher: "TU Wien / Chaincode Labs (arXiv)", date: "2026-08-21" }
  - { title: "Agent-OSI: An Interoperability Architecture for Communication and Settlement in the Decentralized Internet of Agents", url: "https://arxiv.org/abs/2602.13795", publisher: "arXiv", date: "2026-02" }
---

## What it is

Bitcoin is a bearer asset: whoever holds the key holds the money, and no issuer can freeze it. Lightning adds payment channels so that small payments settle instantly for fractions of a cent. L402, from Lightning Labs, joins Lightning to HTTP: a server answers a request with `402 Payment Required`, a Lightning invoice and a macaroon; the client pays and presents the payment preimage as proof.[^l402]

## Why it matters to an organism

L402 is the cleanest fit for a machine. There is no account to open, no card to hold, and no identity to verify, so the organism can pay for inference, storage or hosting per request. On 12 November 2026 Lightning Labs released pi402, which embeds a Lightning wallet in the Pi coding agent and pays for inference per token over L402 and MPP.[^pi402] Nostr Wallet Connect lets the reasoning process request payments from a wallet held elsewhere, with per-connection limits, so that a manipulated model cannot empty the treasury.[^nwc]

## Limits

Liquidity management on Lightning is operational work, and an always-online node is a target. The deeper problem is demand: few compute providers sell over L402 today, so an organism that wants to live entirely on Bitcoin rails has a short menu. pi402 is a start on the inference side, not yet a market.

## Binding payment to identity

L402 proves that a request was paid for; it does not by itself say who paid. NostrAgent (September 2026) binds L402 payments to an agent's Nostr identity, alongside identity declarations, scoped delegation chains and peer attestations on the same relays, so that payment, identity and delegated authority share one key history.[^nostragent3] For an organism that hires other agents, this links a payment to the identity that was delegated the task, and lets both be checked offline from signed events.

## How a channel works

A payment channel starts when two parties lock funds in a funding transaction on the Bitcoin chain. After that, they exchange signed updates of the balance off-chain, and only the funding and the closing transaction reach the chain; everything in between stays private.[^iceberg] Channels compose into a network, so a payment can travel through intermediaries that do not share a channel with either end.[^lifecycle] A systematisation of payment channel network research surveys the main design questions: pathfinding and routing, virtual channels, state channels, payment channel hubs and rebalancing.[^sokpcn]

The economics were modelled early. Brânzei, Segal-Tomer and Tennenholtz (2017) study how fees and liquidity shape what users pay, and find that a small number of on-chain transactions can support a much larger number of Lightning transactions.[^charge]

## Measured behaviour of the network

| Study | What was measured | Finding |
|---|---|---|
| Waugh and Holz (2020) | Routing payments of various sizes to nearly every node | Only small payments had a reasonable chance of success; at best about a third of destination nodes could be reached. Failures came from transient errors (insufficiently funded channels) and permanent ones (offline nodes).[^avail] |
| Waugh and Holz (2020) | Node liveness and advertised addresses | Of 4,558 nodes on 15 September 2019, 4,038 were still there a month later and 3,197 two months later. Many nodes ran on cloud providers. Propagated address information was often stale, for IP and onion addresses alike.[^avail] |
| Grötschla et al. (2024) | Channel lifecycle from gossip and on-chain data | Channels averaged 0.69 updates a day, with a median of 0.05. Nearly 60% of cooperatively closed channels were resurrected, meaning their outputs funded another channel.[^lifecycle] |
| Grötschla et al. (2024) | Reopening after closure | For 35% of closed public channels at least one output funded another public channel; among cooperatively closed channels the shares were 56% for public and 33% for private channels.[^lifecycle] |
| Pathfinding exposition (2024) | Routing strategies of Lightning clients | A node's connectivity strongly influences which path and client perform best; LND's implementation gave the highest success rates across most payment-amount bins.[^pathfind] |

For an organism, the practical points are that small payments route best, that the network's advertised state lags reality, and that channels are routinely closed and reopened, often as a way to rebalance.

## Privacy of payments

Kappos et al. (2020) separate three privacy properties of Lightning and show each can be weakened with public information:[^lnpriv]

- **Channel balances.** Although a channel's capacity is public, the split between its two sides is meant to stay secret. An active party that opens channels can learn the balance of a channel by sending payments and reading the outcomes.
- **On-path relationship anonymity.** An intermediate node that routes a payment should not learn which other nodes, beyond its immediate neighbours, are on the route. In simulation, intermediate nodes could infer sender and recipient.
- **Off-path payment privacy.** A node not on the route should learn nothing about it. By comparing snapshots of channel balances over time, an active observer could infer payments from where and by how much balances changed.

So Lightning hides payments from the chain, but not fully from participants in the network. An organism that pays for services over Lightning still leaves traces with the nodes that route for it and with observers that probe balances.

## Threats to the organism's Lightning funds

**One online key per endpoint.** Gerhart et al. (August 2026) note that each side of a Lightning channel relies on a single online key holding the endpoint's funds, and that a single key is a single point of failure.[^iceberg] Their construction, Iceberg, lets one side of a channel operate as a t-of-n threshold group while appearing to the counterparty as an ordinary MuSig2 participant, so threshold custody can be deployed on one side without changes to Bitcoin, the Lightning protocol or the other party. A threshold group tolerating one corrupted member kept over 93% of the payment throughput of an unmodified endpoint. The paper reports that public channel capacity reached about 5,600 BTC in December 2025, across about 15,000 public nodes.[^iceberg] This connects Lightning custody to the organism's [threshold keys](/technology/threshold-keys/): the always-online channel key can be split across bodies.

**Being offline.** Because Lightning keys must be online to route and to react, an always-online node is part of the organism's exposure, as the Limits section notes.

## HTTP 402 as a settlement primitive

Agent-OSI (February 2026) treats HTTP 402 as an application-layer challenge and response, analogous to HTTP 401 for authentication, whose settlement backend can be plugged in: an escrow contract, a payment channel or a signed off-chain receipt. Its prototype used a blockchain escrow, and found that for generative workloads end-to-end latency was dominated by task execution rather than settlement, and that keeping negotiation and delivery off the settlement backend cut per-session settlement cost by about 51% against a more on-chain baseline.[^agentosi] L402 is one instance of this pattern with Lightning as the backend; the same challenge shape works for an organism that sells services and wants to choose its settlement rail.

## Open problems

- Routing reliability for anything but small payments, and stale gossip.[^avail]
- Privacy against routing nodes and balance probers.[^lnpriv]
- Threshold custody for channel keys, now prototyped but not widely deployed.[^iceberg]
- Few sellers of compute over L402, as the Limits section records.

[^sokpcn]: Kolachala, Ababneh and Vishwanathan, "SoK: Payment Channel Networks", arXiv:2407.20968, 2024. <https://arxiv.org/abs/2407.20968>
[^lifecycle]: "On the Lifecycle of a Lightning Network Payment Channel", arXiv:2409.15930, 24 Sep 2024. <https://arxiv.org/abs/2409.15930>
[^lnpriv]: Kappos et al., "An Empirical Analysis of Privacy in the Lightning Network", arXiv:2003.12470, 2020. <https://arxiv.org/abs/2003.12470>
[^avail]: Waugh and Holz, "An empirical study of availability and reliability properties of the Bitcoin Lightning Network", arXiv:2006.14358, 25 Jun 2020. <https://arxiv.org/abs/2006.14358>
[^charge]: Brânzei, Segal-Tomer and Tennenholtz, "How to Charge Lightning: The Economics of Bitcoin Transaction Channels", arXiv:1712.10222, 2017. <https://arxiv.org/abs/1712.10222>
[^pathfind]: "An Exposition of Pathfinding Strategies Within Lightning Network Clients", arXiv:2410.13784, 2024. <https://arxiv.org/abs/2410.13784>
[^iceberg]: Gerhart et al., "Enabling Threshold Custody for the Lightning Network with Nested Threshold Multi-Signatures", arXiv:2608.20705, 21 Aug 2026. <https://arxiv.org/abs/2608.20705>
[^agentosi]: "Agent-OSI: An Interoperability Architecture for Communication and Settlement in the Decentralized Internet of Agents", arXiv:2602.13795, 2026. <https://arxiv.org/abs/2602.13795>

[^nostragent3]: Larsen and Moghaddam, "NostrAgent", arXiv:2609.22944, 19 Sep 2026. <https://arxiv.org/abs/2609.22944>

[^l402]: Lightning Labs, "L402". <https://docs.lightning.engineering/the-lightning-network/l402>
[^pi402]: Lightning Labs, "Announcing pi402", 12 Nov 2026. <https://lightning.engineering/posts/2026-11-12-pi-402/>
[^nwc]: NIP-47. <https://github.com/nostr-protocol/nips/blob/master/47.md>
