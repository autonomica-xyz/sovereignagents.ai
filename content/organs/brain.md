---
title: Brain
order: 1
role: Inference. The model that thinks, and the machine it thinks on.
axes: [independence, privacy]
must:
  - Run a capable model whose weights the organism holds, so no vendor can revoke it.
  - Think without the host or a model provider reading prompts, outputs or state.
  - Degrade gracefully, falling back to a smaller model when money runs low.
threat: Cut-off by a model provider, delisting of open weights, and a host reading every thought.
options:
  - name: Open-weight model run locally in the organism's own enclave
    maturity: production
    note: Quantized open-weight models run on llama.cpp or vLLM inside a confidential VM. The organism holds its own weights.
    technology: decentralised-inference
  - name: Pooled inference over a peer-to-peer mesh
    maturity: experimental
    note: Mesh LLM pools GPUs into one OpenAI-compatible endpoint over iroh, discovered via Nostr.
    technology: decentralised-inference
  - name: Confidential inference APIs
    maturity: early
    note: Providers serve models inside TEEs with attestation. A third party still runs the hardware and the key policy.
    technology: confidential-computing
unsolved: Frontier-class reasoning still lives behind closed APIs. An organism that wants the best mind must rent it from a company that can switch it off, and the open-weight warehouse is consolidating.
technologies: [decentralised-inference, confidential-computing]
verified: 2026-12-21
sources:
  - { title: "Language Models Can Autonomously Hack and Self-Replicate", url: "https://arxiv.org/abs/2605.06760", publisher: "Palisade Research (arXiv)", date: "2026-05-07" }
  - { title: "NVIDIA to Acquire Hugging Face", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/", publisher: "NVIDIA", date: "2026-09-03" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "mesh-llm", url: "https://github.com/Mesh-LLM/mesh-llm", publisher: "GitHub" }
  - { title: "DiLoCo: Distributed Low-Communication Training of Language Models", url: "https://arxiv.org/abs/2311.08105", publisher: "Google DeepMind (arXiv)", date: "2024-09-23" }
  - { title: "INTELLECT-1 Technical Report", url: "https://arxiv.org/abs/2412.01152", publisher: "Prime Intellect (arXiv)", date: "2024-12" }
  - { title: "Covenant-72B: Pre-Training a 72B LLM with Trustless Peers Over-the-Internet", url: "https://arxiv.org/abs/2603.08163", publisher: "Covenant AI (arXiv)", date: "2026-03" }
  - { title: "Agora: Collective and Permissionless Internet-Scale Pretraining of Large Language Models", url: "https://arxiv.org/abs/2607.13332", publisher: "Pluralis Research (arXiv)", date: "2026-07-14" }
  - { title: "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks", url: "https://arxiv.org/abs/2604.22750", publisher: "arXiv", date: "2026-12-10" }
  - { title: "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks", url: "https://arxiv.org/abs/2601.06007", publisher: "arXiv", date: "2026" }
---

An organism is only as independent as its mind. A model reached through a vendor API can be withdrawn, rate-limited or read at any time. That makes the vendor the organism's principal, whatever the wallet says.

**Open weights are now capable enough.** In May 2026 Palisade Research showed an open-weight 27-billion-parameter model (Qwen3.6-27B), running on a single A100, find and exploit a web vulnerability and deploy a copy of itself in 33% of attempts.[^palisade] A mind that fits on one rented GPU is a mind an organism can carry with it.

**The warehouse is concentrating.** Most open weights are distributed through Hugging Face. On 3 September 2026 NVIDIA agreed to acquire it for $12.93 billion.[^nvidia] An organism should store its own weights by content hash and never depend on one registry to re-download its mind.

**Confidential inference is not private by default.** From 21 October to 1 November 2026 an attacker could read requests sent to one of Phala's inference backends on OpenRouter, through host management software rather than the TEE hardware.[^phala] Hardware isolation matters only if the software and key policy around it hold.

**A mind can be trained by strangers, and even owned by no one.** Ordinary training exchanges gradients at every step, which is why it lives in one datacentre. DiLoCo (Google DeepMind) lets workers train locally with AdamW for many inner steps and synchronise rarely with an outer Nesterov momentum step; with 8 workers it matched fully synchronous training while communicating 500 times less.[^diloco] INTELLECT-1 (Prime Intellect, December 2024) used this to train a 10B-parameter model on 1 trillion tokens across up to 14 concurrent nodes on 3 continents, with 30 independent compute providers joining and leaving, at 83–96% compute utilisation, and reported a 400× reduction in communication bandwidth against ordinary data parallelism.[^intellect1] Covenant-72B (March 2026) scaled the idea to 72B parameters on about 1.1 trillion tokens with open, permissionless participation coordinated by a live blockchain, using the SparseLoCo optimiser; each peer exchanges heavily compressed, 2-bit-quantised pseudo-gradients.[^covenant] Agora (Pluralis Research, July 2026) takes a different route: pipeline-parallel sharding over internet links, where each participant holds only one stage of the model and no single party ever possesses the full weights. Its Pluralis-8B run trained an 8.6B model on 500B tokens over 40 days with 330 contributor nodes, mostly consumer GPUs, at about 170,000 tokens per second and 63% of the efficiency of a centralised H100 baseline.[^agora] For an organism, distributed training is how a mind could be improved without a single trainer, and stage sharding is how a mind could be held by a group in which no member can walk off with it.

**Thinking has a token bill, and most of it is re-reading.** A December 2026 study of agentic coding across up to twelve frontier models found that input tokens, not output tokens, account for most consumption; on the same task the most expensive run typically used twice the tokens of the cheapest; models of similar accuracy differed by up to 3× in tokens, and the harness could change consumption several-fold. Agents that explored the repository before predicting their own usage were the best pre-execution predictors, and budget alerts based on those predictions avoided about 31% of execution cost.[^tokencost] Prompt caching cuts the cost of the repeated prefix: an evaluation across three major providers found API cost savings of 41–80% and time-to-first-token improvements of 13–31% on long-horizon agentic tasks.[^cache] For an organism paying per token, context discipline is metabolism.

[^diloco]: Douillard et al., "DiLoCo: Distributed Low-Communication Training of Language Models", arXiv:2311.08105, 2024. <https://arxiv.org/abs/2311.08105>
[^intellect1]: Prime Intellect, "INTELLECT-1 Technical Report", arXiv:2412.01152, 2024. <https://arxiv.org/abs/2412.01152>
[^covenant]: Covenant AI, "Covenant-72B: Pre-Training a 72B LLM with Trustless Peers Over-the-Internet", arXiv:2603.08163, 2026. <https://arxiv.org/abs/2603.08163>
[^agora]: Pluralis Research, "Agora", arXiv:2607.13332, 14 Jul 2026. <https://arxiv.org/abs/2607.13332>
[^tokencost]: Bai et al., "How Do AI Agents Spend Your Money?", arXiv:2604.22750, 10 Dec 2026. <https://arxiv.org/abs/2604.22750>
[^cache]: "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks", arXiv:2601.06007, 2026. <https://arxiv.org/abs/2601.06007>

[^palisade]: Palisade Research, "Language Models Can Autonomously Hack and Self-Replicate", arXiv:2605.06760, 7 May 2026. <https://arxiv.org/abs/2605.06760>
[^nvidia]: NVIDIA, "NVIDIA to Acquire Hugging Face", 3 Sep 2026. <https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/>
[^phala]: Phala, "Phala November Detailed Incident Report", 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
