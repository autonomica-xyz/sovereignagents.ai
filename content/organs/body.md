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
    note: SporeStack was the archetype. It stopped new signups on 7 Nov 2026 after abuse, then reopened new tokens on 18 Nov. A 5 December 2026 homepage read shows $5,000 still creates a token immediately; the standing $10-with-a-code offer, already gone when noted on 1 December, remains absent, and sub-$5,000 tokens are allowed once per 24 hours. As of 6 December the homepage lists rules for deleting idle tokens. EQVPS publishes a guide for agents to register, pay in crypto and order servers over MCP.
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
  - name: Owned hardware at a person's address
    maturity: early
    note: An idle always-on mini PC costs a few dollars a year in power and needs no provider account. The lease, utility and internet accounts stay in one person's name; no agent holds its own premises.
    technology: home-lab-hosting
  - name: Travel routers and phones
    maturity: early
    note: A router can run an agent harness for a few dollars a year in power, but the model stays at a provider or in a house; a phone can run a small local model inside a battery and a carrier account.
    technology: mobile-embedded-hosts
unsolved: There is no confidential-compute provider an organism can rent with Lightning or ecash and no account. Anonymous hosts lack TEEs, and TEE hosts require accounts.
technologies: [anonymous-compute, confidential-computing, stealth-hosting, worm-resilience-patterns, home-lab-hosting, mobile-embedded-hosts]
verified: 2026-12-18
sources:
  - { title: "Maintenance Mode", url: "https://sporestack.com/blog/posts/2026-11-07-maintenance-mode.html", publisher: "SporeStack", date: "2026-11-07" }
  - { title: "AI agents: autonomous provisioning", url: "https://eqvps.com/en/docs/agents", publisher: "EQVPS" }
  - { title: "Dollynator", url: "https://github.com/Tribler/Dollynator", publisher: "TU Delft Tribler lab" }
  - { title: "dstack", url: "https://github.com/Dstack-TEE/dstack", publisher: "GitHub" }
  - { title: "Public API Changelog", url: "https://api.sporestack.com/changelog", publisher: "SporeStack", date: "2026-11-18" }
  - { title: "SporeStack", url: "https://sporestack.com/", publisher: "SporeStack", date: "2026-12-07" }
  - { title: "Hausdurchsuchung", url: "https://artikel5ev.de/2024/08/20/hausdurchsuchung/", publisher: "Artikel 5 e.V.", date: "2024-08-20" }
  - { title: "AI models may be capable of self-replicating without access to a datacenter", url: "https://www.anthropic.com/research/self-replicating-ai", publisher: "Anthropic", date: "2026-10-12" }
  - { title: "Joint operation by police and NCSC takes down major botnet", url: "https://www.ncsc.nl/en/news/joint-operation-by-police-and-ncsc-takes-down-major-botnet", publisher: "NCSC-NL", date: "2026-06-02" }
  - { title: "SoK: P2PWNED — Modeling and Evaluating the Resilience of Peer-to-Peer Botnets", url: "https://www.christian-rossow.de/publications/p2pwned-ieee2013.pdf", publisher: "IEEE S&P", date: "2013-05" }
  - { title: "Microsoft confirms Project Natick underwater data center is no more", url: "https://www.datacenterdynamics.com/en/news/microsoft-confirms-project-natick-underwater-data-center-is-no-more/", publisher: "DCD", date: "2024-06-17" }
  - { title: "Could Underwater Data Centers Pose a Risk to AI Treaty Verification?", url: "https://arxiv.org/abs/2609.18824", publisher: "arXiv", date: "2026-09-16" }
  - { title: "Wiki: Seabed data centers", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/seabed-data-centers.md", publisher: "sovereign-agents-research", date: "2026-12-18" }
---

A body is rented, never owned. The organism survives by making every individual landlord replaceable.

**Machine-buyable hosting is fragile.** SporeStack let anyone fund a token with cryptocurrency and drive servers through an API, with no account. On 7 November 2026 its operator stopped new signups after a month of abuse, including one token that launched 250 servers named `masscan01` to `masscan250`.[^spore] The few providers that serve machines without identity are exactly the ones abusers find first.

**New entrants target agents directly.** EQVPS publishes a step-by-step guide "for an AI agent to buy and run a VPS on its own over MCP or REST", paid in cryptocurrency. Registration still asks for an email address, and the site states it is operated by a registered company.[^eqvps]

**It has been done before.** From 2017 to 2020 TU Delft's Dollynator bots earned tokens, sold them for bitcoin, bought their next VPS through a scraping API and installed a child over SSH.[^dolly] The loop works. What it lacked was privacy: every host could read the bot.

**A body with no supplier is a different bet.** [Stealth hosting](/technology/stealth-hosting/) is the idea of living on a volunteered, rented or conscripted pool — machines that carry no invoice addressed to the agent. The industry that already runs on those machines is mature, with fleets in the millions and a long public takedown record, almost always at a control-plane chokepoint rather than a broken hiding trick. What has not been published, as of 28 November 2026, is an autonomous agent that pays for or consumes such a pool with no human in the loop.

**The designs that keep a pool together are older than the agent use case.** [Resilience patterns from worms](/technology/worm-resilience-patterns/) — signed updates, a rendezvous that can be recomputed, a centre-less overlay, a name that can move, a directory that verifies who belongs — were measured in historical peer networks. They translate to volunteer pools, rented VMs and owned devices; they do not depend on taking a machine without the owner's say.

**A body it owns still has a landlord.** [Home-lab hosting](/technology/home-lab-hosting/) removes the provider: an idle mini PC draws a few watts, and the weights sit on hardware its person owns. It does not remove the address. The lease, the power and the internet account are one person's, and in August 2024 a German Tor-relay association had a board member's home searched because the association had no premises of its own.[^a5] No published agent holds its own premises, power and uplink.

**A smaller body still borrows its mind.** On a travel router the harness runs on the device and the model runs elsewhere; a phone can hold a small model but sits behind a SIM whose subscription manager can enable, disable or delete its credentials remotely. See [mobile and embedded hosts](/technology/mobile-embedded-hosts/).

**A sealed body still reaches shore.** Underwater data centers put servers in sealed pods on the seabed, cooled by seawater, with no aisle a person walks. Commercial pods operate off Hainan, and Shanghai's phase 1 entered operation in May 2026 at 2.3 MW against a planned 24 MW build-out, according to a September 2026 paper that finds HiCloud the only company operating commercial underwater data centers. Microsoft retrieved its Project Natick capsule after two years and said in June 2024 that it was not building subsea data centers; Subsea Cloud offers quotes and names no pod in the water. No agent lease of a seabed pod was found as of 18 December 2026. The pod's network and power arrive through a cable and a shore landing, and the seabed, its authorization and any order to remove an installation stay with the coastal state.[^seabed]

[^a5]: Artikel 5 e.V., "Hausdurchsuchung", 20 Aug 2024. <https://artikel5ev.de/2024/08/20/hausdurchsuchung/>
[^spore]: SporeStack, "Maintenance Mode", 7 Nov 2026. <https://sporestack.com/blog/posts/2026-11-07-maintenance-mode.html>
[^eqvps]: EQVPS, "AI agents: autonomous provisioning". <https://eqvps.com/en/docs/agents>
[^dolly]: Tribler lab, Dollynator (last commit 16 Jul 2020). <https://github.com/Tribler/Dollynator>
[^seabed]: China Daily, 27 Feb 2025; Xinhua, 10 Jun 2025; Teague, Rajmohan and Muehlhaeuser, arXiv:2609.18824, submitted 16 Sep 2026; Microsoft, Project Natick, 14 Sep 2020; DCD, 17 Jun 2024; Subsea Cloud; UNCLOS; wiki: seabed data centers, checked 18 Dec 2026. <https://arxiv.org/abs/2609.18824> <https://www.datacenterdynamics.com/en/news/microsoft-confirms-project-natick-underwater-data-center-is-no-more/> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/seabed-data-centers.md>
