---
title: The cost of a dollar-a-day agent
order: 11
summary: At prices observed on 27 November 2026, a 70B-class open-weight model already fits a $1/day budget on a metered API. A GPU rented around the clock does not.
maturity: production
verdict: Metered APIs make a continuously running open-weight agent cheap enough to live on a dollar a day; a dedicated 24/7 GPU at that budget does not exist at any price we observed.
components:
  - { name: "Metered inference APIs", what: "Pay per token for an open-weight model hosted by someone else.", maturity: production, url: "https://openrouter.ai/meta-llama/llama-3.3-70b-instruct" }
  - { name: "Rented GPUs", what: "A whole GPU billed by the hour, used or not.", maturity: production, url: "https://www.vast.ai/pricing" }
organs: [metabolism, body, brain]
verified: 2026-12-21
sources:
  - { title: "Vast.ai pricing", url: "https://www.vast.ai/pricing", publisher: "Vast.ai", date: "2026-11-27" }
  - { title: "llama-3.3-70b-instruct on OpenRouter", url: "https://openrouter.ai/meta-llama/llama-3.3-70b-instruct", publisher: "OpenRouter", date: "2026-11-27" }
  - { title: "gpt-oss-120b on OpenRouter", url: "https://openrouter.ai/openai/gpt-oss-120b", publisher: "OpenRouter", date: "2026-11-27" }
  - { title: "Apple Mac Mini M4 review", url: "https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html", publisher: "NotebookCheck", date: "2024-11-15" }
  - { title: "Electric Power Monthly, Table 5.6.A", url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a", publisher: "U.S. EIA", date: "2026-09" }
  - { title: "The plunging price of thought", url: "https://epoch.ai/publications/the-plunging-price-of-thought", publisher: "Epoch AI", date: "2026-09-22" }
  - { title: "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks", url: "https://arxiv.org/abs/2604.22750", publisher: "arXiv", date: "2026-12-10" }
  - { title: "Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks", url: "https://arxiv.org/abs/2601.06007", publisher: "arXiv", date: "2026" }
  - { title: "A-MEM: Agentic Memory for LLM Agents", url: "https://arxiv.org/abs/2502.12110", publisher: "arXiv", date: "2025" }
  - { title: "Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study", url: "https://arxiv.org/abs/2409.03992", publisher: "arXiv", date: "2024-09" }
---

## What it is

An organism that stays awake all day needs to know whether a dollar will buy a mind. $1/day is $30 in a 30-day month, or 720 GPU-hours if the machine is rented around the clock. The break-even rate for a dedicated GPU is therefore $0.0417 per GPU-hour.

## What the prices say

On 27 November 2026, metered API floors included llama-3.3-70b at $0.10 per million input tokens and $0.32 per million output tokens (DeepInfra, listed on OpenRouter), and gpt-oss-120b at $0.03 / $0.15.[^or70][^or120] At those prices a 70B-class dense model, and cheaper mixture-of-experts models, already sit inside a $1/day budget for ordinary metered use.

A GPU rented 24/7 does not. The lowest RTX 4090 offer on Vast.ai's pricing page that day was $0.07 per GPU-hour, or $1.68/day, with a much higher median; every other provider we checked was further above the $0.0417 break-even.[^vast]

Epoch AI has reported that the cost of a given level of AI performance has been falling at about 47% per quarter since 2023, roughly 13× per year. That figure is capability-adjusted, not the price of one fixed model, and it should not be read as a promise that dedicated GPUs will soon clear the $1/day line.[^epoch]

## Assessment

The cheap path today is a metered API. That path reintroduces a provider who can refuse service and read prompts unless the call sits in a confidential enclave. The expensive path is a machine the organism rents by the hour. Closing that gap matters more than shaving another fraction of a cent off token prices. The agent's own habit of re-reading its context, not the headline rate, is what usually spends the budget. A third path, a machine its person already owns, costs a few dollars a year in power at idle (about $50 a year at a constant 31.5 W load) and ties the body to one address; see [home-lab hosting](/technology/home-lab-hosting/).[^homelab]

## Where the tokens go

The budget depends less on the price per token than on how many tokens an agent burns. A December 2026 study of agentic coding tasks, across up to twelve frontier models, two harnesses and four environments, found:[^tokencost2]

| Finding | Figure |
|---|---|
| Most consumption is input, not output | Input tokens account for most of agentic token use |
| Run-to-run variance on the same task | The most expensive run typically used twice the tokens of the cheapest |
| More tokens do not mean better results | Higher usage did not guarantee higher accuracy |
| Human difficulty labels | Only weakly aligned with actual resource use |
| Model differences | Similarly accurate models consumed up to 3× different amounts |
| Harness differences | The harness changed consumption several-fold and could reorder models |
| Budget prediction | Pre-execution prediction enabled alerts that avoided about 31% of execution cost |

For a dollar-a-day organism, the same model can fit or break the budget depending on the harness and on how much history each turn resends.

## Cutting the bill

- **Prompt caching.** Across three major providers, caching cut API costs by 41–80% and improved time to first token by 13–31% on long-horizon agentic tasks, because the repeated prefix of the conversation is reused instead of reprocessed.[^cache2]
- **Selective memory.** A-MEM reports about 1,200 tokens per memory operation, 85–93% fewer than baselines such as MemGPT at about 16,900 tokens, by retrieving only the top-k relevant memories.[^amem2]

## The cost of sealing the mind

Running the model in confidential hardware adds little. On NVIDIA Hopper GPUs, TEE mode overhead stayed below 7% for most typical LLM queries and fell to nearly zero for larger models and longer sequences, with the penalty coming from encrypted CPU–GPU transfer.[^hopper2]

[^tokencost2]: Bai et al., "How Do AI Agents Spend Your Money?", arXiv:2604.22750, 10 Dec 2026. <https://arxiv.org/abs/2604.22750>
[^cache2]: "Don't Break the Cache", arXiv:2601.06007, 2026. <https://arxiv.org/abs/2601.06007>
[^amem2]: Xu et al., "A-MEM", arXiv:2502.12110, 2025. <https://arxiv.org/abs/2502.12110>
[^hopper2]: "Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study", arXiv:2409.03992, 2024. <https://arxiv.org/abs/2409.03992>

[^or70]: OpenRouter, llama-3.3-70b-instruct, accessed 27 Nov 2026. <https://openrouter.ai/meta-llama/llama-3.3-70b-instruct>
[^or120]: OpenRouter, gpt-oss-120b, accessed 27 Nov 2026. <https://openrouter.ai/openai/gpt-oss-120b>
[^vast]: Vast.ai pricing, accessed 27 Nov 2026. <https://www.vast.ai/pricing>
[^homelab]: NotebookCheck, Mac Mini M4 review, 15 Nov 2024 (2.6 W idle, 31.5 W load average), at the U.S. EIA September 2026 residential average of 18.17 ¢/kWh. <https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html> <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a>
[^epoch]: Epoch AI, "The plunging price of thought", 22 Sep 2026. <https://epoch.ai/publications/the-plunging-price-of-thought>
