---
title: Mobile and embedded hosts
order: 19
summary: Travel routers, phones and vehicle computers as bodies. A router can run an agent harness for a few dollars a year in power, but the model runs elsewhere; a phone can run a small model inside a battery and a carrier account.
maturity: early
verdict: A router is a cheap outbound-only harness and a phone is a small local mind. Neither is a body that keeps running without a person; no agent on a vehicle computer was found as of 12 December 2026.
components:
  - { name: "hermes-openwrt", what: "Packages the Hermes agent harness for OpenWrt 25.12 on aarch64 routers with 1 GB of RAM. The model runs at a provider or on a computer in the house, not on the router. 11 stars, last pushed 5 December 2026.", maturity: experimental, url: "https://github.com/TAIPANBOX/hermes-openwrt" }
  - { name: "RouterClaw", what: "A Go agent loop for a TP-Link router with 32 MB of RAM and 4 MB of flash. The README calls it experimental; the last push was 18 July 2026.", maturity: experimental, url: "https://github.com/root643/routerclaw" }
  - { name: "Phone as a local model host", what: "One iPhone Air (A19) ran a 1.2B model at 77.3 tokens a second and Llama 3.1 8B at 7.6 tokens a second while throttled. One author's phone, not a census.", maturity: experimental, url: "https://ananasdda.github.io/pocket-ai-lab/benchmarks" }
  - { name: "Agent on a vehicle computer", what: "No published agent whose weights and keys live on a vehicle computer was found as of 12 December 2026.", maturity: research }
organs: [body]
verified: 2026-12-21
sources:
  - { title: "hermes-openwrt", url: "https://github.com/TAIPANBOX/hermes-openwrt", publisher: "GitHub", date: "2026-12-05" }
  - { title: "RouterClaw", url: "https://github.com/root643/routerclaw", publisher: "GitHub", date: "2026-07-18" }
  - { title: "Beryl AX (GL-MT3000)", url: "https://www.gl-inet.com/products/gl-mt3000/", publisher: "GL.iNet" }
  - { title: "GL.iNet Beryl AX review", url: "https://www.servethehome.com/gl-inet-beryl-ax-gl-mt3000-travel-router-review/3/", publisher: "ServeTheHome", date: "2026-01-09" }
  - { title: "Electric Power Monthly, Table 5.6.A", url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a", publisher: "U.S. EIA", date: "2026-09" }
  - { title: "Pocket AI Lab, iPhone LLM benchmark", url: "https://ananasdda.github.io/pocket-ai-lab/benchmarks", publisher: "Pocket AI Lab" }
  - { title: "Foreground service timeouts", url: "https://developer.android.com/develop/background-work/services/fgs/timeout", publisher: "Android Developers", date: "2026-12-09" }
  - { title: "How eSIM works", url: "https://www.gsma.com/solutions-and-impact/technologies/esim/how-it-works/", publisher: "GSMA" }
  - { title: "Vehicle cybersecurity", url: "https://www.nhtsa.gov/technology-innovation/vehicle-cybersecurity", publisher: "NHTSA" }
  - { title: "Wiki: Mobile and embedded hosts", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/mobile-embedded-hosts.md", publisher: "sovereign-agents-research", date: "2026-12-12" }
  - { title: "Adaptive AI Agent Placement and Migration in Edge Intelligence Systems", url: "https://arxiv.org/abs/2508.03345", publisher: "arXiv", date: "2025" }
  - { title: "A Performance Evaluation of a Quantized Large Language Model on Various Smartphones", url: "https://arxiv.org/abs/2312.12472", publisher: "Haltia AI (arXiv)", date: "2023-12-19" }
  - { title: "MELTing point: Mobile Evaluation of Language Transformers", url: "https://arxiv.org/abs/2403.12844", publisher: "arXiv", date: "2024-03" }
  - { title: "Mobile Edge Intelligence for Large Language Models: A Contemporary Survey", url: "https://arxiv.org/abs/2407.18921", publisher: "arXiv", date: "2024-07" }
  - { title: "EdgeShard: Efficient LLM Inference via Collaborative Edge Computing", url: "https://arxiv.org/abs/2405.14371", publisher: "arXiv", date: "2024-05" }
  - { title: "LinguaLinked: A Distributed Large Language Model Inference System for Mobile Devices", url: "https://arxiv.org/abs/2312.00388", publisher: "arXiv", date: "2023-12" }
  - { title: "Inference performance evaluation for LLMs on edge devices with a novel benchmarking framework and metric", url: "https://arxiv.org/abs/2508.11269", publisher: "arXiv", date: "2025-08" }
  - { title: "FlexInfer: Breaking Memory Constraint via Flexible and Efficient Offloading for On-Device LLM Inference", url: "https://arxiv.org/abs/2503.03777", publisher: "arXiv", date: "2025-03" }
  - { title: "HeteGen: Heterogeneous Parallel Inference for Large Language Models on Resource-Constrained Devices", url: "https://arxiv.org/abs/2403.01164", publisher: "arXiv", date: "2024-03" }
---

## What it is

Small always-on devices are the cheapest bodies there are, and they can leave a fixed address. The question is what actually runs on them. In both router projects checked on 12 December 2026, the harness is on the device and the model is somewhere else; a phone is the one case where a small model runs on the device itself.

## Routers

hermes-openwrt packages the Hermes harness for vanilla OpenWrt 25.12 on aarch64 routers with 1 GB of RAM (512 MB fits one conversation) and about 350 MB of flash or a USB stick. The author measured, on 3–5 October 2026, 25–35 seconds for one conversation and about 200 MB for the gateway; six conversations were answered on the 1 GB routers. It ships off, opens no port and answers one Telegram allowlist. Its README says the router runs the agent and the model runs at a provider or on a computer in the house: "A router cannot run a model." Releases are stuck on Hermes 0.21.5, because later ones need Python 3.14 and OpenWrt 25.12 ships 3.13.[^hermes]

RouterClaw goes smaller: a Go binary for a 32 MB TP-Link, run from `/tmp`, holding DeepSeek, Telegram and Google keys. After a power loss, a Windows batch file on a PC recompiles it and copies it back. It was last pushed on 18 July 2026.[^claw]

Power is the cheap part. GL.iNet lists the Beryl AX (GL-MT3000) at under 8 W. ServeTheHome measured 2.6 W idle and 3.3 W with one 2.5GbE link, and put the street price under $95. At the US residential average of 18.17 ¢/kWh (September 2026, preliminary) that is about $4.14 to $5.25 a year at those readings and $12.73 at the 8 W ceiling. The meter readings are the review's, not a measurement with the agent running.[^beryl][^eia]

## Phones

Pocket AI Lab's benchmarks on one iPhone Air (A19, 11.5 GB as iOS reported) show a 1.2B model at 77.3 tokens a second, 2B–3B models at 26.3–36.6 when not throttled, and Llama 3.1 8B at 7.6, marked throttled by 66%. That is one handset.[^pocket] On Android, an app targeting Android 15 or higher may run `dataSync` and `mediaProcessing` foreground services for six hours in a 24-hour period, reset when the app returns to the foreground. The cap applies to those two service types, not every process.[^android]

## The radio

GSMA describes eSIM subscription management as remote: once credentials are installed, the manager "remotely manages the SIM thereafter (enable, disable and delete the credentials as necessary during the product's lifetime)." That covers a phone, a vehicle modem or a 5G stick behind a router, so a cellular uplink is the account holder's, not the device's.[^gsma]

## Vehicles

No published agent keeps its weights and keys on a vehicle computer. NHTSA lists over-the-air firmware-update security as research.[^nhtsa]

## What would have to be true

1. The weights run on the embedded device; both router projects keep the model elsewhere.
2. The device restarts after power loss without a person at a PC.
3. No natural person holds the approval PIN, the Telegram allowlist, the SIM account or the socket's address.
4. Enough independent radios that losing one does not end the organism.
5. A published agent on a vehicle that is not the manufacturer's telematics.

A router is a high-leverage cheap harness and a low-leverage body: it can leave the registered home, which a [home-lab](/technology/home-lab-hosting/) box cannot, but the weights still sit at a provider, in a house or in a pocket.

## Placement and migration at the edge

A 2025 study looks at LLM-based agents deployed on edge servers rather than in cloud datacentres, where resources are limited and heterogeneous and mobile users need agents to follow them. It proposes placing agents with ant-colony optimisation and LLM-based optimisation under resource, latency and cost constraints, and migrating them by transferring only essential state; it was implemented with AgentScope across globally distributed edge servers and reports lower deployment latency and migration cost.[^edgeplace2] For a small body, the useful idea is that an agent can be defined by a small essential state that moves between devices, rather than by the device it started on.

## What limits a model on a small device

**Memory bandwidth.** The MELT study (MobiCom 2024), which benchmarked instruction-tuned LLMs on Android, iOS and NVIDIA Jetson devices while tracing memory and energy, found large variation across devices and confirmed that LLM inference is largely memory-bound. Quantisation cut memory needs sharply and made execution viable, at a non-negligible accuracy cost below 4-bit precision. From energy footprint and thermal behaviour, the authors conclude that continuous execution of LLMs on mobile devices remains elusive.[^melt] A 2025 benchmarking framework proposes memory bandwidth utilisation, the share of a device's memory bandwidth a model actually uses, as a metric for deploying LLMs on edge hardware.[^elib]

**Heat.** On iOS, the operating system reduces resource use according to thermal state, in four levels: nominal, fair, serious and critical. A 2023 study of a quantised model of 2.95 GiB across iPhone generations measured sampling, prompt decoding and inference under different thermal states, and found the thermal state stayed within the fair range in tests with a 90-second delay between prompts.[^iphone] The Pocket AI Lab figures above, where Llama 3.1 8B was marked throttled by 66%, show the same limit on one handset.

**Memory capacity.** When a model does not fit in memory, offloading moves parts of it between storage and memory. FlexInfer uses asynchronous prefetching, balanced memory locking and flexible tensor preservation, and reports up to 12.5× better performance than existing offloading methods under limited resources.[^flexinfer] HeteGen runs LLMs on devices with limited resources by parallelising across heterogeneous processors.[^hetegen]

## Splitting a mind across small devices

Several designs run one model across several edge devices instead of fitting it on one.

| System | Design | Reported result |
|---|---|---|
| EdgeShard (2024) | Partitions an LLM into shards across edge devices and cloud servers, with dynamic programming to choose devices and partition points | Up to 50% latency reduction and 2× throughput over baselines on Llama 2 models on a heterogeneous prototype[^edgeshard] |
| LinguaLinked (2023) | Segments an LLM across trusted mobile devices with linear optimisation, structured data flow between segments, and runtime load balancing | 1.11–1.61× faster single-threaded and 1.73–2.65× multi-threaded than the baseline; load balancing adds 1.29–1.32×[^lingua] |
| Mobile edge intelligence survey (2024) | Places AI at the edge of mobile networks; in split inference a model is partitioned and compute-heavy parts run on edge servers | Survey of caching, delivery, training and inference at the edge[^mei] |

For an organism, splitting is a way to run a larger mind on a group of cheap devices it holds, such as several phones or boards. The cost is that every device holding a shard must stay reachable, and a shard in the clear on a device is readable by whoever holds that device.

## Threat model from the organism's view

- **The model lives elsewhere.** Both router projects above keep the harness on the device and the model at a provider, so the device is a limb rather than a brain.
- **Thermal and battery limits.** Continuous inference heats a phone and drains its battery, which caps how much thinking a mobile body can do in a day.[^melt]
- **The uplink belongs to someone.** A cellular connection is tied to the SIM account holder, as the radio section notes.
- **Shards spread trust.** A split model keeps each device from holding the whole mind, but exposes activations passed between devices unless the link is protected.

## Open problems

- Running weights on embedded devices rather than remotely.
- Sustained inference without thermal throttling.[^melt]
- Restarting after power loss without a person.
- Accuracy loss from aggressive quantisation.[^melt]

[^melt]: "MELTing point: Mobile Evaluation of Language Transformers", arXiv:2403.12844, 2024. <https://arxiv.org/abs/2403.12844>
[^elib]: "Inference performance evaluation for LLMs on edge devices with a novel benchmarking framework and metric", arXiv:2508.11269, 2025. <https://arxiv.org/abs/2508.11269>
[^iphone]: "A Performance Evaluation of a Quantized Large Language Model on Various Smartphones", arXiv:2312.12472, 19 Dec 2023. <https://arxiv.org/abs/2312.12472>
[^flexinfer]: "FlexInfer: Breaking Memory Constraint via Flexible and Efficient Offloading for On-Device LLM Inference", arXiv:2503.03777, 2025. <https://arxiv.org/abs/2503.03777>
[^hetegen]: "HeteGen: Heterogeneous Parallel Inference for Large Language Models on Resource-Constrained Devices", arXiv:2403.01164, 2024. <https://arxiv.org/abs/2403.01164>
[^edgeshard]: "EdgeShard: Efficient LLM Inference via Collaborative Edge Computing", arXiv:2405.14371, 2024. <https://arxiv.org/abs/2405.14371>
[^lingua]: "LinguaLinked: A Distributed Large Language Model Inference System for Mobile Devices", arXiv:2312.00388, 2023. <https://arxiv.org/abs/2312.00388>
[^mei]: "Mobile Edge Intelligence for Large Language Models: A Contemporary Survey", arXiv:2407.18921, 2024. <https://arxiv.org/abs/2407.18921>

[^edgeplace2]: "Adaptive AI Agent Placement and Migration in Edge Intelligence Systems", arXiv:2508.03345, 2025. <https://arxiv.org/abs/2508.03345>

[^hermes]: hermes-openwrt README and feed release `hermes-agent` 0.21.5-r28; repository created 8 Sep 2026, last pushed 5 Dec 2026, read 12 Dec 2026. <https://github.com/TAIPANBOX/hermes-openwrt>
[^claw]: RouterClaw README; repository created 13 Jul 2026, last pushed 18 Jul 2026. <https://github.com/root643/routerclaw>
[^beryl]: GL.iNet, Beryl AX product page; ServeTheHome review, 9 Jan 2026. <https://www.gl-inet.com/products/gl-mt3000/> <https://www.servethehome.com/gl-inet-beryl-ax-gl-mt3000-travel-router-review/3/>
[^eia]: U.S. EIA, Electric Power Monthly Table 5.6.A, September 2026, released 24 Nov 2026; 2026 values are preliminary. Annual figures are derived at 8,760 hours. <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a>
[^pocket]: Pocket AI Lab benchmarks, app 1.2.0, runs 3 Sep–23 Oct 2026. <https://ananasdda.github.io/pocket-ai-lab/benchmarks>
[^android]: Android Developers, foreground service timeouts, updated 9 Dec 2026. <https://developer.android.com/develop/background-work/services/fgs/timeout>
[^gsma]: GSMA, eSIM: how it works. <https://www.gsma.com/solutions-and-impact/technologies/esim/how-it-works/>
[^nhtsa]: NHTSA, vehicle cybersecurity. <https://www.nhtsa.gov/technology-innovation/vehicle-cybersecurity>
