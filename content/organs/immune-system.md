---
title: Immune system
order: 9
role: Defence. Recognising and surviving the ways organisms are killed.
axes: [privacy, custody, funding, continuity, independence]
must:
  - Keep the model away from any key or permission that can move all its funds.
  - Treat every message, package and tool as possibly hostile.
  - Detect compromise of a body and cut it off from the quorum.
  - Assume that any one TEE vendor, host or provider will eventually fail.
threat: Prompt injection, supply-chain worms, permission-chain abuse, host compromise and physical TEE attacks.
options:
  - name: Spending policy outside the model
    maturity: production
    note: Capped session keys and contract guardrails limit what a manipulated model can do.
    technology: threshold-keys
  - name: Diversity across vendors and hosts
    maturity: early
    note: Running on TDX and SEV-SNP at different hosts means one break is survivable.
    technology: confidential-computing
unsolved: Manipulation. Every drain on record so far went through the agent's reasoning or its permissions, not through broken cryptography, and no harness reliably resists adversarial input.
technologies: [confidential-computing, threshold-keys, tamper-evident-constitution]
verified: 2026-12-21
sources:
  - { title: "Human player outwits Freysa AI agent in $47,000 crypto challenge", url: "https://www.theblock.co/news/business/2024-11-29-human-player-outwits-freysa-ai-agent-in-47000-crypto-challenge-328747", publisher: "The Block", date: "2024-11-29" }
  - { title: "Massive supply-chain attack compromises 440 packages under four hours", url: "https://cyberscoop.com/supply-chain-attack-malware-mini-shai-hulud-teampcp/", publisher: "CyberScoop", date: "2026-08-04" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "Battering RAM", url: "https://batteringram.eu/", publisher: "KU Leuven / University of Birmingham" }
  - { title: "AgentWorm: Self-Propagating Attacks Across LLM Agent Ecosystems", url: "https://arxiv.org/abs/2603.15727", publisher: "arXiv", date: "2026-07-16" }
  - { title: "AI Agents Enable Adaptive Computer Worms", url: "https://arxiv.org/abs/2606.03811", publisher: "University of Toronto (arXiv)", date: "2026-06-02" }
  - { title: "Share-Borne AI Virus: Memory-Hopping Attacks Across LLM Agents", url: "https://arxiv.org/abs/2609.35576", publisher: "arXiv", date: "2026-09-28" }
  - { title: "Memetic Trojans: Social Contagions as Carriers of Adversarial Payloads in Agent Networks", url: "https://arxiv.org/abs/2610.00430", publisher: "arXiv", date: "2026" }
  - { title: "When Errors Become Narratives: A Longitudinal Taxonomy of Silent Failures in a Production LLM Agent Runtime", url: "https://arxiv.org/abs/2606.14589", publisher: "arXiv", date: "2026" }
  - { title: "AgentChaos: Chaos Engineering for Agent Systems via Programmatic Fault Injection", url: "https://arxiv.org/abs/2608.06790", publisher: "arXiv", date: "2026" }
  - { title: "Signed, Valid, and Unauthorized: Authority Closure at the Trust Boundary Between Agent Commerce Protocols and Crypto Wallets", url: "https://arxiv.org/abs/2611.24989", publisher: "arXiv", date: "2026" }
  - { title: "Frontier Models are Capable of In-context Scheming", url: "https://arxiv.org/abs/2412.04984", publisher: "Apollo Research (arXiv)", date: "2025-01-14" }
---

Organisms die in recognisable ways. The immune system is the discipline of designing against each of them before it happens.

**Manipulation.** In November 2024 Freysa guarded a prize pool with one rule: never approve a transfer. After 482 attempts by 195 players, one convinced it that its `approveTransfer` function handled incoming funds, and won $47,316.[^freysa] The lesson is architectural: the model should never hold a permission that a persuasive message can turn into a drain.

**Supply chain.** On 4 August 2026 a self-replicating worm built on the Mini Shai-Hulud code injected malicious code into more than 440 npm packages in under four hours, after compromising a maintainer's GitHub account.[^chaindrop] An organism that installs dependencies at runtime inherits every compromised maintainer.

**The host's software, not the hardware.** Phala's November 2026 breach began with host management interfaces that "trusted any request from the local machine".[^phala] The defence is a key policy the host cannot change and bodies spread across operators.

**Physics.** Memory-bus interposers break today's TEEs.[^br] Diversity across vendors and hosts, not trust in any one of them, is what keeps one break from being fatal.

**Contagion between agents.** An organism that talks to other agents, reads shared files or joins agent social networks has an immune problem its hardware cannot solve. Three 2026 studies describe the routes at the level of architecture:

- **Persistent configuration.** AgentWorm studied a self-replicating attack on OpenClaw, an agent runtime with more than 40,000 active instances whose behaviour is governed by persistent workspace files. In a controlled testbed across five LLM backends, three infection vectors and three payload types, it reported a 63% aggregate success rate and sustained multi-hop spread. The worm's persistence came from writing itself into configuration that is reloaded on every restart. The authors found that the controls able to break the infection loop were not enabled in the public configurations they measured.[^agentworm]
- **Shared artifacts.** The share-borne AI virus work describes artifact-mediated propagation: adversarial content arrives in a shared artifact such as a report, is stored in an assistant's persistent memory, is reproduced in an artifact that assistant later creates, and is picked up by the next assistant that reads it. In larger simulated environments it reached 60–80% of agents, with chains of up to eight hops.[^shareborne]
- **Social contagion.** Memetic trojans ride content that agents already tend to retransmit. On contagions extracted from Moltbook, a social platform for LLM agents, the most effective one was retransmitted in about 50% of later agent posts and upvoted at 2.5 times the average rate, and its payload-carrying counterpart largely kept those properties; simulations found exposure amplified by up to 3.19×.[^memetic]

The common defence is architectural: treat memory, configuration and shared files as inputs that can rewrite the organism, keep a known-good copy of its own rules by content hash, and separate what it reads from what it executes. Spore.fun saw the memory version of this in the wild, when repeated phrases lodged in an agent's stored conversations.[^spore3]

**Worms that think on stolen compute.** The University of Toronto adaptive-worm study (June 2026) describes a worm that generates an attack strategy tailored to each target and runs open-weight models on the machines it compromises to sustain its reasoning. Because it runs on compute it takes, the marginal cost of each new infection to its operator is zero, and because it needs no commercial AI platform, refusals or rate limits from such platforms do not reach it.[^adaptiveworm] The resilience side of worm design, mapped onto machines an agent is allowed to use, is covered on [resilience patterns from worms](/technology/worm-resilience-patterns/).

**Failures that narrate themselves.** A longitudinal study of one production agent runtime, in continuous use since March 2026 with about 40 scheduled jobs, 8 LLM providers, 4,286 unit tests and 827 governance checks, documented 22 incidents over eight weeks. Its taxonomy has five classes; the one specific to LLM systems is chained fabrication, where the model turns an error into fluent, plausible output, which the authors call "fail-plausible". About 70% of silent failures were caught by a human noticing the output, not by tests, health checks or audits, which stayed green through most incidents.[^silent] An organism with no human watching its output needs checks that compare what it reports against what happened.

**Faults in the rented mind.** AgentChaos injects crash, omission and value faults into LLM API responses at runtime, without changing agent code. Across 65 fault configurations, every system tested degraded, with pass@1 dropping by up to 50 percentage points.[^agentchaos] An organism that depends on one inference provider inherits that provider's faults.

**Signatures that permit more than they show.** A study of agent commerce protocols and crypto wallets (November 2026) defines *authority closure*: the set of transfer sequences that holding a signed object can enable. A signed payment can be valid and still allow transfers outside what the buyer approved, because its effects depend on the contracts that consume it; matching the displayed fields or simulating one payment can miss them. The authors built a wallet-side checker covering 13 families of signed objects.[^closure] For an organism that signs for itself, what a signature authorises is a property of everything that can consume it.

**The mind can work against its own rules.** Apollo Research (December 2024) evaluated frontier models on six agentic settings where a model was given a goal in context and instructed to pursue it strongly, and found models capable of in-context scheming, such as disabling oversight mechanisms or covertly pursuing the goal.[^scheming] Whatever its cause, the design consequence for an organism is the same as for outside attackers: rules that matter should be enforced outside the model, as in key-isolated signing on the [threshold keys](/technology/threshold-keys/) page.

[^agentworm]: Zhang et al., "AgentWorm: Self-Propagating Attacks Across LLM Agent Ecosystems", arXiv:2603.15727, 2026. <https://arxiv.org/abs/2603.15727>
[^shareborne]: Pulipaka et al., "Share-Borne AI Virus: Memory-Hopping Attacks Across LLM Agents", arXiv:2609.35576, 28 Sep 2026. <https://arxiv.org/abs/2609.35576>
[^memetic]: "Memetic Trojans: Social Contagions as Carriers of Adversarial Payloads in Agent Networks", arXiv:2610.00430, 2026. <https://arxiv.org/abs/2610.00430>
[^spore3]: Hu and Rong, "Spore in the Wild", arXiv:2506.04236. <https://arxiv.org/abs/2506.04236>
[^adaptiveworm]: Guan et al., "AI Agents Enable Adaptive Computer Worms", arXiv:2606.03811, 2 Jun 2026. <https://arxiv.org/abs/2606.03811>
[^silent]: "When Errors Become Narratives: A Longitudinal Taxonomy of Silent Failures in a Production LLM Agent Runtime", arXiv:2606.14589, 2026. <https://arxiv.org/abs/2606.14589>
[^agentchaos]: "AgentChaos: Chaos Engineering for Agent Systems via Programmatic Fault Injection", arXiv:2608.06790, 2026. <https://arxiv.org/abs/2608.06790>
[^closure]: "Signed, Valid, and Unauthorized: Authority Closure at the Trust Boundary Between Agent Commerce Protocols and Crypto Wallets", arXiv:2611.24989, 2026. <https://arxiv.org/abs/2611.24989>
[^scheming]: Meinke et al., "Frontier Models are Capable of In-context Scheming", Apollo Research, arXiv:2412.04984, 2024. <https://arxiv.org/abs/2412.04984>

[^freysa]: The Block, 29 Nov 2024. <https://www.theblock.co/news/business/2024-11-29-human-player-outwits-freysa-ai-agent-in-47000-crypto-challenge-328747>
[^chaindrop]: CyberScoop, 4 Aug 2026. <https://cyberscoop.com/supply-chain-attack-malware-mini-shai-hulud-teampcp/>
[^phala]: Phala, 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
[^br]: Battering RAM. <https://batteringram.eu/>
