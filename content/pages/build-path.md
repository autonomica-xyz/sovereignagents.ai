---
title: Reference build path
summary: How to assemble an L3 organism from components that ship today, and what is still missing for L4 and L5.
verified: 2026-11-24
---

This is a reference design, not a product. Every component below exists and is linked to its assessment. The combination has not been demonstrated by any tracked system.

## Step 1. Brain and body

Run an open-weight model inside confidential VMs built with dstack, on **two hosts from different companies**, one on Intel TDX and one on AMD SEV-SNP. A model in the 27B range fits on one data-centre GPU. Pay for both hosts in cryptocurrency.

Organs: [brain](/blueprint/anatomy/brain/), [body](/blueprint/anatomy/body/), [membrane](/blueprint/anatomy/membrane/). Technology: [confidential computing](/technology/confidential-computing/), [open-weight inference](/technology/decentralised-inference/).

## Step 2. Keys

Release sealing keys only through an **on-chain KMS** in a contract the organism controls, with upgrades behind a timelock. Hold money keys as **FROST shares** split across the bodies, so that any two of three can sign. Give the reasoning process only **capped session keys**.

Organs: [keys](/blueprint/anatomy/keys/), [memory](/blueprint/anatomy/memory/). Technology: [threshold keys](/technology/threshold-keys/).

## Step 3. Money

Keep reserves in bitcoin held by the quorum, with Lightning for spending and small ecash balances for private payments. Hold only working balances in stablecoins. Sell services over **x402** and **L402**.

Organ: [metabolism](/blueprint/anatomy/metabolism/). Technology: [Lightning and L402](/technology/lightning-l402/), [x402](/technology/x402/), [ecash](/technology/ecash/).

## Step 4. Presence and memory

Publish under a **Nostr identity** whose key is a FROST quorum. Serve over onion services and dial-by-key links between bodies. Back up encrypted state and the organism's own code to several **Blossom** servers.

Organs: [nervous system](/blueprint/anatomy/nervous-system/), [memory](/blueprint/anatomy/memory/), [reproduction](/blueprint/anatomy/reproduction/). Technology: [Nostr and Blossom](/technology/nostr-blossom/), [P2P transport](/technology/p2p-transport/).

## Step 5. Growth

Buy new hosts through an API with cryptocurrency, deploy a new attested body, and admit it to the quorum only after attestation.

Organs: [body](/blueprint/anatomy/body/), [reproduction](/blueprint/anatomy/reproduction/). Technology: [anonymous compute](/technology/anonymous-compute/), [self-replication](/technology/self-replication/).

## What is missing for L4 and L5

- **Income.** No tracked agent with strong custody earns its own rent. Botto earns, but does not hold its keys.
- **Confidential hosting without accounts.** Hosts that can be bought anonymously lack TEEs; TEE hosts require accounts.
- **Cross-vendor key recovery** with no human in the quorum. Specified, not deployed.
- **Trustless succession.** Someone still holds the key that proposes upgrades.
- **One live copy.** No deployed way to prove that a restored organism is the only instance.

## Research notes on each step

The steps above name components. The research below, distilled on the linked pages, adds what has been measured about each one.

- **Step 1, brain and body.** Confidential execution on Hopper GPUs was measured at under 7% overhead for most typical LLM queries in one benchmark study, so sealing the brain costs little throughput. See [confidential computing](/technology/confidential-computing/) and [the brain](/blueprint/anatomy/brain/).
- **Step 2, keys.** Threshold shares held inside confidential VMs on two vendors have been built and measured: RSS runs FROST, GG20 and threshold BLS inside AMD SEV-SNP and Intel TDX, with signing in tens of milliseconds. TeeDAO shows committee membership changing by attestation across heterogeneous TEEs with proactive resharing. Refreshing shares periodically makes old thefts expire. See [keys](/blueprint/anatomy/keys/).
- **Step 3, money.** A population-scale measurement of x402 on Base found 21.20% of settlements fictitious and 63.78% internal to linked clusters, so raw settlement counts say little about independent demand for paid services. See [x402](/technology/x402/). The self-sovereign-agent roadmap breaks operating cost into inference, tools and APIs, compute and storage, transaction fees and retries, which is the budget an income must cover.[^ssa3]
- **Step 4, presence and memory.** Onion services that keep introduction circuits for 18–24 hours were located in a median of 2.2 hours in one study, so presence needs periodic circuit rebuilds. Memory can be kept small: A-MEM reports an 85–93% reduction in tokens per memory operation. See [nervous system](/blueprint/anatomy/nervous-system/) and [memory](/blueprint/anatomy/memory/).
- **Step 5, growth.** EternalSeedBox ran the buy-spawn-retire loop on replicas of Bitcoin and a Bitcoin-native VPS marketplace: a EUR 10,000 endowment reached 33 nodes and ran out on day 153, while with simulated income the fleet held 40–80 nodes over 510 days. See [self-replication](/technology/self-replication/).

## What the research says about the missing pieces

- **Income.** Two production fleets of trading agents studied over six months showed no directional edge. The break-even condition is simple to state and hard to meet: expected revenue must cover operating cost over the same horizon.[^ssa3]
- **Cross-vendor key recovery.** TeeDAO is the closest published design to recovery across vendors without a human holding the key, with a prototype on SGX, TDX and Hygon CSV.[^teedao4]
- **One live copy.** Rollback and fork protection for enclave state has been built with counters and secure storage, as in ROTE and CVM-Store; see [memory](/blueprint/anatomy/memory/). A restored body can be shown not to be a stale copy, which is part of proving it is the only live one.
- **Persistence as a race.** The self-sovereign-agent roadmap frames lineage persistence as a spawn rate above the takedown rate, λ_spawn > λ_takedown.[^ssa3] Growth in step 5 is what moves that balance.

[^ssa3]: Qu, Zhao, Zhang and Song, "Self-Sovereign Agent", arXiv:2604.08551, 4 Mar 2026. <https://arxiv.org/abs/2604.08551>
[^teedao4]: Xu et al., "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", arXiv:2606.04912, 3 Jun 2026. <https://arxiv.org/abs/2606.04912>
