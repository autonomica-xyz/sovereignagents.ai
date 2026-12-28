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
verified: 2026-12-28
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
  - { title: "Self-replicating seedbox servers using programmable money", url: "https://arxiv.org/abs/2609.05431", publisher: "arXiv", date: "2026-06-19" }
  - { title: "Adaptive AI Agent Placement and Migration in Edge Intelligence Systems", url: "https://arxiv.org/abs/2508.03345", publisher: "arXiv", date: "2025" }
  - { title: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", url: "https://arxiv.org/abs/2205.15359", publisher: "arXiv", date: "2022" }
  - { title: "dstack: A Zero Trust Framework for Confidential Containers", url: "https://arxiv.org/abs/2509.11555", publisher: "arXiv", date: "2025-09-15" }
  - { title: "BOINC: A Platform for Volunteer Computing", url: "https://arxiv.org/abs/1903.01699", publisher: "arXiv", date: "2019-03" }
  - { title: "The Computational and Storage Potential of Volunteer Computing", url: "https://arxiv.org/abs/cs/0602061", publisher: "arXiv", date: "2006-02" }
  - { title: "SoK: A cloudy view on trust relationships of CVMs -- How Confidential Virtual Machines are falling short in Public Cloud", url: "https://arxiv.org/abs/2503.08256", publisher: "arXiv", date: "2025-03" }
  - { title: "Inference performance evaluation for LLMs on edge devices with a novel benchmarking framework and metric", url: "https://arxiv.org/abs/2508.11269", publisher: "arXiv", date: "2025-08" }
  - { title: "Moving a Running AI Agent Sandbox Between Nodes", url: "https://sandbox0.ai/blog/2026-09/live-migration-ai-agent-sandboxes", publisher: "Sandbox0", date: "2026-09-22" }
  - { title: "Moving a Serving Engine Between GPUs", url: "https://research.nodus-compute.ai/zero-blackout-moves", publisher: "Nodus", date: "2026-11" }
  - { title: "Confidential VM live migration troubleshooting", url: "https://docs.cloud.google.com/confidential-computing/confidential-vm/docs/troubleshoot-live-migration", publisher: "Google Cloud" }
  - { title: "Intel MigTD v0.7.3", url: "https://github.com/intel/MigTD", publisher: "Intel", date: "2026-12-18" }
  - { title: "Wiki: Live migration", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/live-migration.md", publisher: "sovereign-agents-research", date: "2026-12-22" }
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

**A body that renews its own lease.** EternalSeedBox (June 2026) is a worked design for bodies that pay for themselves. Each node is a VPS leased through the SporeStack marketplace, holding a Bitcoin wallet; every twelve hours it checks its remaining lease and either renews, spawns a child, or sweeps its funds to a healthier peer and lets the lease lapse. Nodes find each other over an IPv8 overlay organised as a community, and dying nodes use a registry to choose where to send their remaining funds. In simulation the fleet kept going as long as income exceeded per-node rent.[^seedbox4] The design shows the body as a lease with a budget attached, where the decision to keep or leave a machine is economic rather than operational.

**Moving a body.** Migration is what makes a landlord replaceable in practice. A 2025 edge-placement study models where to place LLM agents across heterogeneous edge servers under resource, latency and cost constraints, and makes migration cheaper by moving only essential state.[^edgeplace] For sealed bodies, CTR adds checkpoint, transfer and restore to SGX enclaves without hardware changes, with migration time growing linearly with enclave size.[^ctr3] dstack's portable confidential containers aim at the same move across different TEE vendors.[^dstack3] The [memory](/blueprint/anatomy/memory/) page covers the rollback and cloning risks that come with moving state.

**The moves that ship are started by the provider.** As of 22 December 2026, every published live migration of a running body is a move the current provider starts. Sandbox0 measured six sequential migrations of a Python workload holding 128 MiB on 22 September 2026: from the drain trigger to the first authenticated response on the destination took 3.40 to 3.64 seconds, a median of 3.52 seconds, by stop-and-copy, and external connections may need to reconnect. An update on 16 October 2026 said the source was closed and self-hosting had ended, and the public repository was archived that day. Nodus, in November 2026, moved stock vLLM 0.30.0 running Qwen3-8B onto another host's busy GPU with a median blackout of 13.62 seconds over six migrations, against 42.21 seconds for a stock restart; the image omits the weights, which reload from files, the KV cache is not moved, neither path is in the product, and the pre-registered exact-match guard failed under live batching. Google live-migrates some AMD SEV confidential VMs during its own host maintenance, generally available for new N2D Milan machines on 26 February 2024 and for C3D on 7 April 2026; every other confidential VM type, including Intel TDX and AMD SEV-SNP, and any VM with a GPU attached, is stopped instead. Intel MigTD v0.7.3 (18 December 2026) is sample code for moving a TDX guest to another TDX host, and the host starts it. Cai and others (July 2026) built a research prototype that migrates AMD SEV to Hygon CSV, a pair inside one TEE stack. TALOS (September 2025) has the source shut down the original or abort after the destination attests, the anti-twin shape, prototyped on SGX and Keystone rather than for a language-model agent. No published system starts the move from the agent, lands outside the source provider's administration, carries sealed keys and leaves the source unable to keep a runnable twin. A drain keeps a running process that a restart would lose, for as long as the provider that runs it keeps running it.[^livemig]

**Bodies far from hands.** A 2026 assessment of underwater data centres finds power delivery and cooling tractable, but interconnect and the hands-on maintenance that large runs need to be severe obstacles.[^udc] A sealed pod removes the aisle a person walks; it does not remove the need for someone to fix hardware, which for an organism means accepting that a body it cannot reach will eventually fail and must be replaceable.

## Kinds of body

| Body | Who supplies it | What the organism controls | Main exposure |
|---|---|---|---|
| Rented VPS bought by API | A hosting provider | Choice of machine, payment | Account, invoice, provider that can stop it |
| Prepaid crypto VPS | BitLaunch, SporeStack and similar | Server lifecycle through the API | Balance reaching zero; deletion rules |
| Confidential VM | Cloud providers offering TEEs | Code and keys inside the VM | Provider-controlled parts of the trusted stack[^cloudy2] |
| Home machine | A person | Hardware | Address, power and uplink in one person's name |
| Small device | A person or place | Harness, sometimes a small model | Model elsewhere; uplink tied to a SIM account |
| Volunteer pool | Many device owners | Scheduling of donated work | Owners can withdraw; consent is theirs |

**Volunteer computing.** BOINC, described in a 2019 paper by its creator, is a platform for volunteer computing in which volunteers' computers do work for scientific projects.[^boinc] An earlier study (2006) estimated the computational and storage potential of volunteer computing from measurements of hosts.[^volpot] Volunteer pools are bodies that owners lend, and the [stealth hosting](/technology/stealth-hosting/) page compares their scale with other pools.

**Who controls a confidential body.** A 2025 systematisation of confidential VMs in public clouds found that all major cloud providers retain control over critical parts of the trusted software stack and in some cases intervene in remote attestation.[^cloudy2] A sealed body protects memory from the host's operating system, while parts of the software that starts and attests it can remain the provider's.

**Edge bodies.** Benchmarks of LLM inference on edge platforms find memory capacity and bandwidth the main constraint, and propose memory bandwidth utilisation as a metric for fitting models to edge hardware.[^elib2] See [mobile and embedded hosts](/technology/mobile-embedded-hosts/).

## Threat model from the organism's view

- **One landlord.** Any single supplier can stop a body; the organism survives by making each replaceable.
- **Balance.** Prepaid bodies stop when funds run out.
- **Address.** Owned and small bodies sit at an address tied to a person.
- **Migration.** Moving a body is how a landlord becomes replaceable in practice, and moving a sealed body must not create a second live copy.

[^boinc]: Anderson, "BOINC: A Platform for Volunteer Computing", arXiv:1903.01699, 2019. <https://arxiv.org/abs/1903.01699>
[^volpot]: "The Computational and Storage Potential of Volunteer Computing", arXiv:cs/0602061, 2006. <https://arxiv.org/abs/cs/0602061>
[^cloudy2]: "SoK: A cloudy view on trust relationships of CVMs", arXiv:2503.08256, 2025. <https://arxiv.org/abs/2503.08256>
[^elib2]: "Inference performance evaluation for LLMs on edge devices with a novel benchmarking framework and metric", arXiv:2508.11269, 2025. <https://arxiv.org/abs/2508.11269>

[^seedbox4]: Dogariu and Pouwelse, arXiv:2609.05431, 19 Jun 2026. <https://arxiv.org/abs/2609.05431>
[^edgeplace]: "Adaptive AI Agent Placement and Migration in Edge Intelligence Systems", arXiv:2508.03345, 2025. <https://arxiv.org/abs/2508.03345>
[^ctr3]: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", arXiv:2205.15359, 2022. <https://arxiv.org/abs/2205.15359>
[^dstack3]: Zhou, Wang and Yin, "dstack", arXiv:2509.11555, Sep 2025. <https://arxiv.org/abs/2509.11555>
[^udc]: "Could Underwater Data Centers Pose a Risk to AI Treaty Verification?", arXiv:2609.18824, 2026. <https://arxiv.org/abs/2609.18824>

[^a5]: Artikel 5 e.V., "Hausdurchsuchung", 20 Aug 2024. <https://artikel5ev.de/2024/08/20/hausdurchsuchung/>
[^spore]: SporeStack, "Maintenance Mode", 7 Nov 2026. <https://sporestack.com/blog/posts/2026-11-07-maintenance-mode.html>
[^eqvps]: EQVPS, "AI agents: autonomous provisioning". <https://eqvps.com/en/docs/agents>
[^dolly]: Tribler lab, Dollynator (last commit 16 Jul 2020). <https://github.com/Tribler/Dollynator>
[^seabed]: China Daily, 27 Feb 2025; Xinhua, 10 Jun 2025; Teague, Rajmohan and Muehlhaeuser, arXiv:2609.18824, submitted 16 Sep 2026; Microsoft, Project Natick, 14 Sep 2020; DCD, 17 Jun 2024; Subsea Cloud; UNCLOS; wiki: seabed data centers, checked 18 Dec 2026. <https://arxiv.org/abs/2609.18824> <https://www.datacenterdynamics.com/en/news/microsoft-confirms-project-natick-underwater-data-center-is-no-more/> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/seabed-data-centers.md>
[^livemig]: Sandbox0, "Moving a Running AI Agent Sandbox Between Nodes", 22 Sep 2026, updated 16 Oct 2026; Nodus, "Moving a Serving Engine Between GPUs", Nov 2026; Google Cloud Confidential VM release notes and live migration troubleshooting; Intel MigTD v0.7.3, 18 Dec 2026; Cai et al., DAC, 26 Jul 2026; Vasileaidis et al., arXiv:2509.05150, 5 Sep 2025; wiki: live migration, checked 22 Dec 2026. <https://sandbox0.ai/blog/2026-09/live-migration-ai-agent-sandboxes> <https://research.nodus-compute.ai/zero-blackout-moves> <https://docs.cloud.google.com/confidential-computing/confidential-vm/docs/release-notes> <https://github.com/intel/MigTD> <https://doi.org/10.1145/3770743.3804271> <https://arxiv.org/abs/2509.05150> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/live-migration.md>
