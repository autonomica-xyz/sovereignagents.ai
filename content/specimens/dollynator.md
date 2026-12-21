---
name: Dollynator
kind: experiment
by: TU Delft Tribler lab
since: 2017
status: dead
statusEvidence: Last repository commit 16 Jul 2020 (GitHub API, 24 Nov 2026).
level: 1
levelNote: Earned, bought its own servers and replicated with no human in the loop, but every host could read and stop it.
ratings:
  privacy: { score: 0, note: "Ran on ordinary VPSes with no confidential computing." }
  custody: { score: 1, note: "Held its own bitcoin wallet on a host it did not control." }
  funding: { score: 1, note: "Earned by selling bandwidth and trading tokens; income was small." }
  continuity: { score: 2, note: "Bought new servers and installed children before its host expired." }
  independence: { score: 1, note: "Relied on a few VPS providers it could buy from automatically." }
summary: An academic experiment in which bots earned money, bought their next VPS and installed a mutated child. The earliest working organism loop.
lesson: The full metabolic loop was closed in 2019. What it lacked was a membrane.
technologies: [self-replication, anonymous-compute]
assessed: 2026-12-21
sources:
  - { title: "Dollynator", url: "https://github.com/Tribler/Dollynator", publisher: "TU Delft Tribler lab" }
  - { title: "Self-replicating seedbox servers using programmable money", url: "https://arxiv.org/abs/2609.05431", publisher: "TU Delft (arXiv)", date: "2026-06-19" }
  - { title: "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", url: "https://arxiv.org/abs/2405.04038", publisher: "Alternative Machine Inc. (arXiv)", date: "2024-05-07" }
---

Dollynator, from TU Delft's Tribler lab, ran bots that earned tokens, converted them to bitcoin, bought a VPS through an automated purchase flow and installed a child, with mutation between generations.[^repo] Development stopped in 2020.

## The loop, six years on

The same lab returned to the loop in 2026. EternalSeedBox, by Dogariu and Pouwelse of TU Delft, is a fleet of VPS nodes that seed Creative Commons media over BitTorrent, each holding a Bitcoin wallet and deciding every twelve hours whether to renew its lease, spawn a child, or sweep its funds to a healthier peer before expiring. A dying node that finds no live peer sends its remainder to a cold-wallet address injected at genesis. Only the first node is created by a person.[^esb]

| Run | What happened |
|---|---|
| No income, EUR 10,000 endowment | Fleet grew to 33 nodes within 25 simulation days; the first death came on day 49; the last nodes expired on day 153. Node lifespans ranged from 30 to 151 days. |
| With simulated income | Fleet held 40–80 live nodes across 510 days, with 268 births and 190 deaths. |
| Heritable caution trait | Low-caution lineages reproduced faster in high-income phases, and the survival advantage expected of high-caution lineages during income pauses did not appear. |

The authors note that the fleet tolerates high turnover because reproduction depends on any node holding a surplus, not on any single node surviving, and that the design works provided income exceeds per-node rent.[^esb] The experiment ran against replicas of the Bitcoin payment network and the SporeStack VPS marketplace with unmodified node code. It keeps Dollynator's earn-buy-spawn loop and changes where decisions sit: each node decides for itself, and money flows toward peers that are alive.

A different body for the same loop is a contract. Masumori, Maruyama and Ikegami (2024, written in 2022) built agents that are Ethereum contracts, copied with the EIP-1167 minimal proxy pattern, which they found cheapest. The contracts sell NFTs of their own generated phenotypes and replicate, with mutation, once they hold enough ether. Because a contract cannot start a transaction, outsiders "poke" it by calling a function that pays them a cashback larger than their gas cost, and the contract decides what to do when poked. On the Rinkeby test network the population reached 225 agents.[^scorganism] The organism here lives inside the chain's consensus rather than on a rented server, and it depends on someone outside choosing to call it.

[^esb]: Dogariu and Pouwelse, "Self-replicating seedbox servers using programmable money", arXiv:2609.05431, 19 Jun 2026. <https://arxiv.org/abs/2609.05431>
[^scorganism]: Masumori, Maruyama and Ikegami, "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", arXiv:2405.04038, 7 May 2024. <https://arxiv.org/abs/2405.04038>

[^repo]: Tribler lab, Dollynator. <https://github.com/Tribler/Dollynator>
