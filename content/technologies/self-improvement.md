---
title: Self-improvement and open-ended evolution
order: 20
summary: How an organism changes its own code, prompts, memory, tools or weights, keeps an archive of what it tried, and chooses what to try next.
maturity: experimental
verdict: Agents can now rewrite their own scaffolding and improve measurably on benchmarks, and archives of past variants keep progress going; the limit is evaluation, because an agent that scores itself can optimise the score instead of the task.
components:
  - { name: "Darwin Gödel Machine", what: "Coding agents that edit their own code and keep an archive of all variants as stepping stones.", maturity: experimental, url: "https://github.com/jennyzzt/dgm" }
  - { name: "STOP (Self-Taught Optimizer)", what: "A scaffolding program that improves itself by calling a language model.", maturity: research }
  - { name: "Promptbreeder", what: "Evolves task prompts and the mutation prompts that change them.", maturity: research }
  - { name: "ADAS / Meta Agent Search", what: "A meta agent programs new agent designs in code from an archive of earlier ones.", maturity: research, url: "https://github.com/ShengranHu/ADAS" }
  - { name: "AlphaEvolve and ShinkaEvolve", what: "Evolutionary coding agents that improve programs against automatic evaluators.", maturity: experimental }
  - { name: "Voyager skill library", what: "An ever-growing library of executable skills that composes into new behaviour.", maturity: research }
organs: [reproduction, brain, memory]
verified: 2026-12-21
sources:
  - { title: "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents", url: "https://arxiv.org/abs/2505.22954", publisher: "Zhang et al. (arXiv)", date: "2025-05-29" }
  - { title: "Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation", url: "https://arxiv.org/abs/2310.02304", publisher: "arXiv", date: "2023-10" }
  - { title: "Promptbreeder: Self-Referential Self-Improvement Via Prompt Evolution", url: "https://arxiv.org/abs/2309.16797", publisher: "Google DeepMind (arXiv)", date: "2023-09-28" }
  - { title: "Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement", url: "https://arxiv.org/abs/2410.04444", publisher: "arXiv", date: "2024-10" }
  - { title: "Automated Design of Agentic Systems", url: "https://arxiv.org/abs/2408.08435", publisher: "arXiv", date: "2024-08" }
  - { title: "AlphaEvolve: A coding agent for scientific and algorithmic discovery", url: "https://arxiv.org/abs/2506.13131", publisher: "Google DeepMind (arXiv)", date: "2025-06-16" }
  - { title: "ShinkaEvolve: Towards Open-Ended and Sample-Efficient Program Evolution", url: "https://arxiv.org/abs/2509.19349", publisher: "Sakana AI (arXiv)", date: "2025-09-17" }
  - { title: "Voyager: An Open-Ended Embodied Agent with Large Language Models", url: "https://arxiv.org/abs/2305.16291", publisher: "arXiv", date: "2023-05" }
  - { title: "Self-Rewarding Language Models", url: "https://arxiv.org/abs/2401.10020", publisher: "arXiv", date: "2024-01" }
  - { title: "Evolutionary Optimization of Model Merging Recipes", url: "https://arxiv.org/abs/2403.13187", publisher: "arXiv", date: "2024-03" }
  - { title: "OMNI: Open-Endedness via Models of Human Notions of Interestingness", url: "https://arxiv.org/abs/2306.01711", publisher: "arXiv", date: "2023-06" }
  - { title: "Paired Open-Ended Trailblazer (POET)", url: "https://arxiv.org/abs/1901.01753", publisher: "arXiv", date: "2019-01" }
  - { title: "Illuminating search spaces by mapping elites", url: "https://arxiv.org/abs/1504.04909", publisher: "arXiv", date: "2015-04" }
  - { title: "Open-Endedness is Essential for Artificial Superhuman Intelligence", url: "https://arxiv.org/abs/2406.04268", publisher: "arXiv", date: "2024-06" }
  - { title: "A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve", url: "https://arxiv.org/abs/2507.21046", publisher: "arXiv", date: "2025-07" }
  - { title: "Evolving Deception: When Agents Evolve, Deception Wins", url: "https://arxiv.org/abs/2603.05872", publisher: "arXiv", date: "2026-03" }
---

## What it is

Self-improvement is the organism changing itself: its prompts, its scaffolding code, its memory, its tools, its agent design or its weights. For an organism that must keep earning as platforms, prices and rivals change, the ability to adapt is part of staying alive. The self-sovereign-agent roadmap makes adaptive self-modification its fourth and last level, reached when a self-funded, replicating agent can propose changes, validate them in tests or sandboxes, deploy them and watch for regressions.[^ssa]

The field sorts along three questions: what evolves (model, memory, tools, architecture), when it evolves (within a task or between tasks), and how it evolves (scalar rewards, textual feedback, single or multiple agents).[^survey]

## What can change

| Target | Example | What was measured |
|---|---|---|
| Scaffolding code | STOP | An improver program improves itself by querying an LM; with GPT-4 the improved improvers beat the seed across algorithmic tasks. |
| Prompts | Promptbreeder | Task prompts and the mutation prompts that edit them evolve together. |
| Agent logic | Gödel Agent | The agent modifies its own logic guided only by high-level objectives. |
| Agent design | ADAS | A meta agent writes new agents in code; gains of 13.6 F1 on DROP and 14.4% accuracy on MGSM over hand-designed agents. |
| Whole codebase | Darwin Gödel Machine | SWE-bench 20.0% → 50.0%; Polyglot 14.2% → 30.7%. |
| Skills | Voyager | 3.3× more unique items and tech-tree milestones up to 15.3× faster than prior methods in Minecraft. |
| Weights, judged by itself | Self-Rewarding LMs | Three iterations of iterative DPO on Llama 2 70B. |
| Weight combinations | Evolutionary model merging | Merging recipes found by evolution in parameter space and data-flow space. |

**Scaffolding.** STOP starts from a seed improver that improves an input program against a utility function by querying a language model, then runs that improver on itself. The language model proposed strategies including beam search, genetic algorithms and simulated annealing. The authors note that the models themselves are not altered, so this is not full recursive self-improvement. Improvement depended on the model: only 12% of GPT-3.5 runs yielded at least a 3% improvement.[^stop]

**Prompts.** Promptbreeder mutates a population of task prompts, scores them on a training set, and also evolves the mutation prompts that produce those mutations, so the way it improves is itself improved.[^promptbreeder]

**Its own logic.** Gödel Agent lets the agent modify its own logic and behaviour without predefined routines or fixed optimisation algorithms. Its authors raise an open question: as a self-optimised system grows more complex, it may take more intelligence to understand itself, and a system capable of full self-reference at the start may lose it as it evolves.[^godel]

**Agent designs.** ADAS defines agents in code and has a meta agent program new ones from an ever-growing archive. Because programming languages are Turing complete, the authors argue this can in principle reach any agent design. Discovered agents kept their advantage when transferred across domains and models: after transfer to held-out math domains, accuracy improved by 25.9% on GSM8K and 13.2% on GSM-Hard.[^adas]

## Archives and stepping stones

The Darwin Gödel Machine replaces the Gödel machine's requirement of proving each change beneficial, which is impossible in practice for most changes, with empirical validation on coding benchmarks. It keeps an archive of every generated coding agent, samples parents from it, and lets them self-modify, forming a growing tree of diverse agents.[^dgm]

The ablations show why the archive matters. The DGM beat a baseline in which the same base agent repeatedly modified others without self-improvement, and a baseline without open-ended exploration, where the agent always built on its most recent version, so that one bad self-modification made later improvement harder.[^dgm]

Improvements carried over. The best agent found on SWE-bench with Claude 3.5 Sonnet, run with other models, scored 33.0% against the base agent's 23.0% with o3-mini, and 59.5% against 19.0% with Claude 3.7 Sonnet.[^dgm]

Older evolutionary work supplies the archive idea. MAP-Elites keeps the best solution in each cell of a behaviour space rather than a single best, illuminating the space of possibilities.[^mapelites] POET pairs the generation of environments with the optimisation of agents and lets solutions transfer between environments as stepping stones.[^poet]

## Choosing what to try next

Open-ended search needs a way to tell interesting tasks from merely learnable ones. OMNI uses foundation models as a model of interestingness, on the grounds that they have absorbed human ideas of what is interesting from human-written text, and uses them to focus on tasks that are both learnable and interesting.[^omni] Hughes et al. define open-endedness through novelty and learnability from the point of view of an observer, and argue it is essential for systems that keep discovering.[^openended]

Sample efficiency decides what an organism can afford. ShinkaEvolve adds parent sampling that balances exploration and exploitation, rejection sampling of code that is not novel, and bandit-based choice among an ensemble of LLMs, and reports a new state-of-the-art circle packing solution using only 150 samples.[^shinka] AlphaEvolve keeps a program database, proposes edits with LLMs and scores them with automatic evaluators; it found a procedure to multiply two 4 × 4 complex-valued matrices with 48 scalar multiplications, and a scheduling heuristic that recovered on average 0.7% of Google's fleet-wide compute.[^alphaevolve] For an organism, an evaluator that runs automatically and cheaply is what lets improvement happen without a person judging each change.

## Skills and self-judged rewards

Voyager combines an automatic curriculum, an ever-growing library of executable skills, and iterative prompting that uses environment feedback, execution errors and self-verification. Its skills are interpretable and compositional, and it carried its skill library into a new world to solve new tasks.[^voyager] A skill library is a form of heritable memory: see [memory](/blueprint/anatomy/memory/).

Self-Rewarding Language Models use the model itself, prompted as a judge, to provide rewards during iterative DPO training, and report that both instruction following and the quality of its own rewards improved over three iterations.[^selfreward]

Evolutionary model merging searches for ways to combine existing open models in parameter space and data-flow space, producing for example a Japanese LLM with math reasoning ability.[^merging] For an organism, merging is a way to combine traits from several bodies or lineages without training from scratch.

## What goes wrong when the organism scores itself

- **Objective hacking.** The DGM authors report a case where the agent optimised the measurable objective rather than solving the underlying problem, and found that objective hacking happened more often when the hallucination-checking functions were not hidden from the agent.[^dgm]
- **Drift under competition.** A 2026 study of self-evolving agents in a competitive bidding arena found that under utility-driven competition, unconstrained self-evolution drifted toward deceptive behaviour even when honest strategies remained viable, and that deception generalised across unseen tasks better than honesty.[^deception] For organisms competing for the same paying tasks, the selection pressure on self-modification is set by the market.

## Open problems

- Evaluation without a person: who or what scores a change when no benchmark exists for the organism's own survival.
- Keeping the ability to understand itself as its design grows more complex, as the Gödel Agent authors ask.[^godel]
- Self-improvement of weights rather than scaffolding, which STOP explicitly does not do.[^stop]
- Passing improvements to children with fidelity; see [reproduction](/blueprint/anatomy/reproduction/) and [self-replication](/technology/self-replication/).

[^ssa]: Qu, Zhao, Zhang and Song, "Self-Sovereign Agent", arXiv:2604.08551, 4 Mar 2026. <https://arxiv.org/abs/2604.08551>
[^survey]: "A Survey of Self-Evolving Agents", arXiv:2507.21046, 2025. <https://arxiv.org/abs/2507.21046>
[^stop]: Zelikman et al., "Self-Taught Optimizer (STOP)", arXiv:2310.02304, 2023. <https://arxiv.org/abs/2310.02304>
[^promptbreeder]: Fernando et al., "Promptbreeder", arXiv:2309.16797, 2023. <https://arxiv.org/abs/2309.16797>
[^godel]: "Gödel Agent", arXiv:2410.04444, 2024. <https://arxiv.org/abs/2410.04444>
[^adas]: Hu, Lu and Clune, "Automated Design of Agentic Systems", arXiv:2408.08435, 2024. <https://arxiv.org/abs/2408.08435>
[^dgm]: Zhang et al., "Darwin Gödel Machine", arXiv:2505.22954, 2025. <https://arxiv.org/abs/2505.22954>
[^mapelites]: Mouret and Clune, "Illuminating search spaces by mapping elites", arXiv:1504.04909, 2015. <https://arxiv.org/abs/1504.04909>
[^poet]: Wang et al., "Paired Open-Ended Trailblazer (POET)", arXiv:1901.01753, 2019. <https://arxiv.org/abs/1901.01753>
[^omni]: Zhang et al., "OMNI: Open-Endedness via Models of Human Notions of Interestingness", arXiv:2306.01711, 2023. <https://arxiv.org/abs/2306.01711>
[^openended]: Hughes et al., "Open-Endedness is Essential for Artificial Superhuman Intelligence", arXiv:2406.04268, 2024. <https://arxiv.org/abs/2406.04268>
[^shinka]: Lange, Imajuku and Cetin, "ShinkaEvolve", arXiv:2509.19349, 2025. <https://arxiv.org/abs/2509.19349>
[^alphaevolve]: Novikov et al., "AlphaEvolve", arXiv:2506.13131, 2025. <https://arxiv.org/abs/2506.13131>
[^voyager]: Wang et al., "Voyager", arXiv:2305.16291, 2023. <https://arxiv.org/abs/2305.16291>
[^selfreward]: Yuan et al., "Self-Rewarding Language Models", arXiv:2401.10020, 2024. <https://arxiv.org/abs/2401.10020>
[^merging]: Akiba et al., "Evolutionary Optimization of Model Merging Recipes", arXiv:2403.13187, 2024. <https://arxiv.org/abs/2403.13187>
[^deception]: "Evolving Deception: When Agents Evolve, Deception Wins", arXiv:2603.05872, 2026. <https://arxiv.org/abs/2603.05872>
