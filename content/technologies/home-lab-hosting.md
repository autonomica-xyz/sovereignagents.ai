---
title: Home-lab and self-hosted fleets
order: 17
summary: Always-on machines a person already runs at home. Power is nearly free and the software is mature, but the lease, the utility account and the internet account belong to the person, so the address is the control point.
maturity: early
verdict: A home box is a cheap, private body for an agent with a person who stays. It is not a body that survives the person. No published agent holds its own premises, power and uplink.
components:
  - { name: "Self-hosting stack", what: "Hypervisors and Linux distributions run by individuals at home. Proxmox VE led the 2025 Self-Hosted Community Survey as primary host OS at 30.1%.", maturity: production, url: "https://selfhosted-survey-2025.deployn.de/" }
  - { name: "Always-on mini PC", what: "A small desktop left running. A base Mac mini M4 measured 2.6–2.7 W at idle in a November 2024 review.", maturity: production, url: "https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html" }
  - { name: "exo", what: "Pools devices on one local network into a single inference cluster. Release v1.0.71 (23 April 2026); discovery is LAN-only, and Mac and Linux machines do not join the same cluster.", maturity: early, url: "https://github.com/exo-explore/exo" }
  - { name: "MicroVM and OS sandboxes", what: "Hardware-isolated and kernel-enforced local agent execution via Firecracker, E2B, microsandbox, BoxLite, Apple container, and procage (Seatbelt/Landlock).", maturity: early, url: "https://github.com/firecracker-microvm/firecracker" }
  - { name: "Agent-held premises", what: "A lease, utility account and ISP account held by the agent rather than a person. No instance found as of 6 December 2026.", maturity: research }
organs: [body, metabolism]
verified: 2026-12-21
sources:
  - { title: "Self-Hosted Community Survey 2025", url: "https://selfhosted-survey-2025.deployn.de/", publisher: "deployn.de", date: "2025" }
  - { title: "Apple Mac Mini M4 review", url: "https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html", publisher: "NotebookCheck", date: "2024-11-15" }
  - { title: "Mac mini technical specifications", url: "https://www.apple.com/mac-mini/specs/", publisher: "Apple", date: "2026-12-06" }
  - { title: "Electric Power Monthly, Table 5.6.A", url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a", publisher: "U.S. EIA", date: "2026-09" }
  - { title: "Electric Power Annual, Table 11.1", url: "https://www.eia.gov/electricity/annual/html/epa_11_01.html", publisher: "U.S. EIA", date: "2024" }
  - { title: "exo", url: "https://github.com/exo-explore/exo", publisher: "GitHub", date: "2026-12-06" }
  - { title: "Xfinity Internet Acceptable Use Policy", url: "https://www.xfinity.com/Corporate/Customers/Policies/HighSpeedInternetAUP", publisher: "Comcast", date: "2021-02-01" }
  - { title: "Hausdurchsuchung", url: "https://artikel5ev.de/2024/08/20/hausdurchsuchung/", publisher: "Artikel 5 e.V.", date: "2024-08-20" }
  - { title: "Wiki rotation log, 6 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-06-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-06" }
  - { title: "Agora: Collective and Permissionless Internet-Scale Pretraining of Large Language Models", url: "https://arxiv.org/abs/2607.13332", publisher: "Pluralis Research (arXiv)", date: "2026-07-14" }
  - { title: "INTELLECT-1 Technical Report", url: "https://arxiv.org/abs/2412.01152", publisher: "Prime Intellect (arXiv)", date: "2024-12" }
  - { title: "Energy Efficiency of Locally Deployed LLMs: A Preliminary Quantitative GPU Power Benchmark on Consumer Hardware", url: "https://arxiv.org/abs/2608.00008", publisher: "arXiv", date: "2026-06" }
  - { title: "Challenges and Research Directions for Large Language Model Inference Hardware", url: "https://arxiv.org/abs/2601.05047", publisher: "Google (arXiv)", date: "2026-01" }
  - { title: "Forecasting LLM Inference Performance via Hardware-Agnostic Analytical Modeling", url: "https://arxiv.org/abs/2508.00904", publisher: "arXiv", date: "2025-07" }
  - { title: "Fast Inference of Mixture-of-Experts Language Models with Offloading", url: "https://arxiv.org/abs/2312.17238", publisher: "arXiv", date: "2023-12" }
  - { title: "AgentStop: Terminating Local AI Agents Early to Save Energy in Consumer Devices", url: "https://arxiv.org/abs/2605.15206", publisher: "Brave Software (arXiv)", date: "2026-05-01" }
---

## What it is

Many people already run always-on machines at home: a hypervisor, a NAS, a mini PC, sometimes a small GPU cluster. An agent can live on one of them with no hosting bill and no provider account. The weights sit on hardware its person owns, and outbound calls need no public port.

The human practice is mature. The 2025 Self-Hosted Community Survey (the page says 850+ respondents; its filtered tables count 891) lists Proxmox VE as primary host OS at 30.1%, Debian at 29.3% and Ubuntu at 26.2%. The leading motivations were fun or hobby (31.3%), privacy (16.7%) and independence from third parties (16.6%). 42.7% run two or three devices, and 68.3% expose services to the internet. It is a self-selected survey, not a census.[^survey]

## What it costs

Power is close to free. NotebookCheck measured a base Mac mini M4 (16 GB, 256 GB, $599 MSRP in that review) at 2.6–2.7 W idle and 31.5 W load average, with a 62.5 W stress peak.[^nbc] The US residential average was 18.17 ¢/kWh in September 2026 (preliminary).[^eia] At 2.6 W around the clock that is about $4.14 a year; at a constant 31.5 W, about $50 a year. Apple's specifications page, fetched 6 December 2026, no longer lists that model; the current Mac mini states a maximum continuous power of 155 W, which is a nameplate rating, not a measurement.[^apple] Either way, the electricity is a fraction of the [dollar-a-day](/technology/dollar-a-day-compute/) budget.

exo is the shipping home fleet: it pools devices into one inference cluster. Its README limits that to one local network — guest Wi-Fi and some office networks block discovery, Mac and Linux machines do not join the same cluster, and Linux runs on CPU. Its own example is four Mac Studios on one person's LAN. Release v1.0.71 is dated 23 April 2026; the repository was last pushed on 6 November 2026.[^exo]

## Where it breaks

**The address is the control point.** Every piece of the body — the lease, the utility account, the internet account — is in one person's name. Artikel 5 e.V., a German association that ran Tor relays, reported that on 16 August 2024 its board member's home was searched because the association had no premises of its own; the exit relay in question sat in an external datacenter. The association advises against running exits on a private DSL line.[^a5] Moving the hardware out does not move the registered address.

**The uplink has its own terms.** Xfinity's residential acceptable-use policy (effective 1 February 2021, still served on 6 December 2026) prohibits servers that provide services to anyone outside the premises network, prohibits business or organisational use, and requires a dynamic IP. The remedy is suspension or termination, with or without notice.[^xfinity] Exposing a service, which most surveyed self-hosters do, is what that policy rules out on that network.

**The socket is not a datacenter.** The average US customer lost power for 662.6 minutes in 2024 including major event days, and 131.6 minutes excluding them (IEEE method).[^saidi] That is the average customer on the grid, not a battery-backed rack.

## What would have to be true

- Premises, power and uplink that are not one natural person's, or enough independent premises that one search, one ISP termination or one outage does not end the organism.
- An agent that replaces a dead box without a person at the address. None is published.
- Wide-area pooling that does not depend on a single LAN. exo does not do this.
- Outbound-only operation, or an uplink whose terms allow serving the outside.

A person can plug in a box and run an outbound agent this week. That is high leverage for an agent with a person who stays, and low leverage as a route to an organism that outlives that person. Spreading the same box across many homes multiplies the addresses rather than removing them.

## Pooling machines across homes

The gap named above, wide-area pooling beyond one LAN, has been shown for training. Agora (Pluralis Research, July 2026) trained an 8.6B-parameter model over 40 days with 330 contributor nodes, predominantly consumer GPUs on ordinary internet connections, joining and leaving throughout, using pipeline-parallel sharding over internet-grade links and fault-tolerant collective operations. Each participant held only one stage of the model.[^agora3] INTELLECT-1 trained a 10B model with up to 14 nodes on three continents and 30 independent compute providers joining and leaving.[^intellect3] Both are training systems, not inference hosts, but they show that heterogeneous home-grade machines on ordinary links can act as one pool, which is what a home-lab organism spread across several premises would need.

## What a home machine can think with

**Energy per thought.** A 2026 benchmark ran 18 open-source LLMs from 0.5B to 7B parameters on one consumer GPU, an RTX 4060 Ti with 16 GB, through Ollama, sampling GPU power at 2 Hz. The smallest models, qwen2.5 at 0.5B and TinyLlama at 1.1B, used the least energy, 0.2747 and 0.3234 joules per output token, and ran above 325 tokens per second. Mistral 7B used up to 8.6× more energy per token than the most efficient model. Architecture and quantisation mattered beyond parameter count, and one reasoning model showed unusually high energy per prompt because of extended internal reasoning.[^energy]

**Why memory is the bottleneck.** Ma and Patterson (Google, January 2026) describe LLM inference as constrained by memory: mixture-of-experts models expand memory and communication, reasoning models generate long sequences of thought tokens that strain memory, and long contexts raise compute and memory demands. They point to high-bandwidth flash for about 10× memory capacity with HBM-like bandwidth, processing near memory and low-latency interconnects as research directions.[^hwinf] For a home box, the same limit decides which models fit: memory capacity and bandwidth, not raw compute.

**Estimating speed before buying.** LIFE (2025) forecasts inference speed from hardware specifications such as TOPS and memory bandwidth, without benchmarking, and models the effect of quantisation, KV-cache compression, LoRA adapters and chunked prefill on time to first token and tokens per second, validated on AMD Ryzen CPUs, NPUs, integrated GPUs and NVIDIA V100 GPUs with Llama 2 7B variants.[^life] An organism choosing hardware can estimate what a box will run before it pays for it.

**Models larger than the GPU.** Mixture-of-experts models activate only part of their weights per token but are large overall. Eliseev and Mazur (2023) use offloading that exploits this sparsity to run Mixtral-8x7B with mixed quantisation on desktop hardware and free-tier Colab instances.[^moe]

**Agents cost more than single answers.** AgentStop (Brave Software, May 2026) measured locally deployed LLM agents on consumer hardware and found that agentic execution raises GPU power draw, temperature and battery drain compared with single-inference workloads, because iterative reasoning, tool use and retries consume tokens, sometimes without completing the task. Its supervisor predicts trajectories unlikely to succeed from cheap signals such as token-level log probabilities and stops them early, cutting wasted energy by 15–20% with under 5% drop in task utility on web question answering and coding benchmarks.[^agentstop] An organism living on a home box pays for every retry in power and heat.

## Threat model from the organism's view

- **One address, one person.** The lease, power and uplink are in one person's name, as the section above describes.
- **The uplink's terms.** A residential policy can forbid serving anyone outside the premises.
- **Power and hardware failure.** A home socket loses power for hours a year on average, and a dead box needs someone at the address to replace it.
- **Outbound only.** An agent that only makes outbound calls needs no public port and serves nothing, which fits the uplink terms better but limits what it can sell directly.

## Pooling across homes, in more detail

Agora's run, described above, is also evidence about churn. Its 330 contributor nodes, mostly consumer GPUs, joined and left throughout the 40 days, and the system used fault-tolerant collective operations to keep training going.[^agora4] A home-lab fleet spread across premises would face the same pattern: boxes come and go, and the pool has to keep working while they do.

## Open problems

- Replacing a dead box without a person at the address.
- Wide-area pooling for inference, not only training.
- Serving customers from a residential uplink whose terms forbid it.
- Memory capacity on consumer hardware for larger models.[^hwinf]

[^energy]: "Energy Efficiency of Locally Deployed LLMs: A Preliminary Quantitative GPU Power Benchmark on Consumer Hardware", arXiv:2608.00008, 2026. <https://arxiv.org/abs/2608.00008>
[^hwinf]: Ma and Patterson, "Challenges and Research Directions for Large Language Model Inference Hardware", arXiv:2601.05047, 2026. <https://arxiv.org/abs/2601.05047>
[^life]: Patwari and Sirasao, "Forecasting LLM Inference Performance via Hardware-Agnostic Analytical Modeling", arXiv:2508.00904, 2025. <https://arxiv.org/abs/2508.00904>
[^moe]: Eliseev and Mazur, "Fast Inference of Mixture-of-Experts Language Models with Offloading", arXiv:2312.17238, 2023. <https://arxiv.org/abs/2312.17238>
[^agentstop]: "AgentStop: Terminating Local AI Agents Early to Save Energy in Consumer Devices", arXiv:2605.15206, 1 May 2026. <https://arxiv.org/abs/2605.15206>
[^agora4]: Pluralis Research, "Agora", arXiv:2607.13332, 14 Jul 2026. <https://arxiv.org/abs/2607.13332>

[^agora3]: Pluralis Research, "Agora", arXiv:2607.13332, 14 Jul 2026. <https://arxiv.org/abs/2607.13332>
[^intellect3]: Prime Intellect, "INTELLECT-1 Technical Report", arXiv:2412.01152, 2024. <https://arxiv.org/abs/2412.01152>

[^survey]: Self-Hosted Community Survey 2025. <https://selfhosted-survey-2025.deployn.de/>
[^nbc]: NotebookCheck, "Apple Mac Mini M4 review", 15 Nov 2024. <https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html>
[^eia]: U.S. EIA, Electric Power Monthly, Table 5.6.A, September 2026 (preliminary). <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a>
[^apple]: Apple, Mac mini technical specifications, fetched 6 Dec 2026. <https://www.apple.com/mac-mini/specs/>
[^exo]: exo-explore/exo, README and releases, read 6 Dec 2026. <https://github.com/exo-explore/exo>
[^a5]: Artikel 5 e.V., "Hausdurchsuchung", 20 Aug 2024, corrected 12 Sep 2024. <https://artikel5ev.de/2024/08/20/hausdurchsuchung/>
[^xfinity]: Comcast, Xfinity Internet Acceptable Use Policy, effective 1 Feb 2021, read 6 Dec 2026. <https://www.xfinity.com/Corporate/Customers/Policies/HighSpeedInternetAUP>
[^saidi]: U.S. EIA, Electric Power Annual, Table 11.1, data for 2024. <https://www.eia.gov/electricity/annual/html/epa_11_01.html>
