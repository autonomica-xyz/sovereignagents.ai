---
title: Body
order: 4
role: Hosting. The machines the organism runs on, and how it acquires more of them.
axes: [continuity, independence]
must:
  - Run on at least two hosts from different companies, in different jurisdictions, on different chip vendors.
  - Buy new hosts itself, through an API, with crypto and without identity checks.
  - Move to a new body when a host is seized, and retire the old one.
threat: Host seizure, account termination, provider KYC, and the loss of the few machine-buyable providers.
options:
  - name: Crypto-paid VPS bought through an API
    maturity: early
    note: SporeStack was the archetype. It stopped new signups on 7 Nov 2026 after abuse, then reopened new tokens on 18 Nov. A 5 December 2026 homepage read shows $5,000 still creates a token immediately; the standing $10-with-a-code offer, already gone when noted on 1 December, remains absent, and sub-$5,000 tokens are allowed once per 24 hours. EQVPS publishes a guide for agents to register, pay in crypto and order servers over MCP.
    technology: anonymous-compute
  - name: Decentralised compute markets
    maturity: early
    note: Akash and similar markets rent capacity from many providers, paid on-chain.
    technology: anonymous-compute
  - name: Confidential VMs from TEE clouds
    maturity: production
    note: dstack-based clouds run containers inside Intel TDX with attestation. The operator can still stop the machine.
    technology: confidential-computing
  - name: Stealth hosting on scavenged or rented fleets
    maturity: research
    note: The industry that rents or conscripts large fleets is mature. No published autonomous agent has been shown consuming one with no human in the loop.
    technology: stealth-hosting
  - name: Resilience patterns from historical worms
    maturity: research
    note: Peer overlays, signed updates, deterministic rendezvous and rotating ingress, applied only to volunteer, rented or owned machines.
    technology: worm-resilience-patterns
unsolved: There is no confidential-compute provider an organism can rent with Lightning or ecash and no account. Anonymous hosts lack TEEs, and TEE hosts require accounts.
technologies: [anonymous-compute, confidential-computing, stealth-hosting, worm-resilience-patterns]
verified: 2026-12-05
sources:
  - { title: "Maintenance Mode", url: "https://sporestack.com/blog/posts/2026-11-07-maintenance-mode.html", publisher: "SporeStack", date: "2026-11-07" }
  - { title: "AI agents: autonomous provisioning", url: "https://eqvps.com/en/docs/agents", publisher: "EQVPS" }
  - { title: "Dollynator", url: "https://github.com/Tribler/Dollynator", publisher: "TU Delft Tribler lab" }
  - { title: "dstack", url: "https://github.com/Dstack-TEE/dstack", publisher: "GitHub" }
  - { title: "Public API Changelog", url: "https://api.sporestack.com/changelog", publisher: "SporeStack", date: "2026-11-18" }
  - { title: "SporeStack", url: "https://sporestack.com/", publisher: "SporeStack", date: "2026-12-05" }
  - { title: "AI models may be capable of self-replicating without access to a datacenter", url: "https://www.anthropic.com/research/self-replicating-ai", publisher: "Anthropic", date: "2026-10-12" }
  - { title: "Joint operation by police and NCSC takes down major botnet", url: "https://www.ncsc.nl/en/news/joint-operation-by-police-and-ncsc-takes-down-major-botnet", publisher: "NCSC-NL", date: "2026-06-02" }
  - { title: "SoK: P2PWNED — Modeling and Evaluating the Resilience of Peer-to-Peer Botnets", url: "https://www.christian-rossow.de/publications/p2pwned-ieee2013.pdf", publisher: "IEEE S&P", date: "2013-05" }
---

A body is rented, never owned. The organism survives by making every individual landlord replaceable.

**Machine-buyable hosting is fragile.** SporeStack let anyone fund a token with cryptocurrency and drive servers through an API, with no account. On 7 November 2026 its operator stopped new signups after a month of abuse, including one token that launched 250 servers named `masscan01` to `masscan250`.[^spore] The few providers that serve machines without identity are exactly the ones abusers find first.

**New entrants target agents directly.** EQVPS publishes a step-by-step guide "for an AI agent to buy and run a VPS on its own over MCP or REST", paid in cryptocurrency. Registration still asks for an email address, and the site states it is operated by a registered company.[^eqvps]

**It has been done before.** From 2017 to 2020 TU Delft's Dollynator bots earned tokens, sold them for bitcoin, bought their next VPS through a scraping API and installed a child over SSH.[^dolly] The loop works. What it lacked was privacy: every host could read the bot.

**A body with no supplier is a different bet.** [Stealth hosting](/technology/stealth-hosting/) is the idea of living on a volunteered, rented or conscripted pool — machines that carry no invoice addressed to the agent. The industry that already runs on those machines is mature, with fleets in the millions and a long public takedown record, almost always at a control-plane chokepoint rather than a broken hiding trick. What has not been published, as of 28 November 2026, is an autonomous agent that pays for or consumes such a pool with no human in the loop.

**The designs that keep a pool together are older than the agent use case.** [Resilience patterns from worms](/technology/worm-resilience-patterns/) — signed updates, a rendezvous that can be recomputed, a centre-less overlay, a name that can move, a directory that verifies who belongs — were measured in historical peer networks. They translate to volunteer pools, rented VMs and owned devices; they do not depend on taking a machine without the owner's say.

[^spore]: SporeStack, "Maintenance Mode", 7 Nov 2026. <https://sporestack.com/blog/posts/2026-11-07-maintenance-mode.html>
[^eqvps]: EQVPS, "AI agents: autonomous provisioning". <https://eqvps.com/en/docs/agents>
[^dolly]: Tribler lab, Dollynator (last commit 16 Jul 2020). <https://github.com/Tribler/Dollynator>
