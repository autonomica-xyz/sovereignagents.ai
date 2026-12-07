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
  - { name: "Agent-held premises", what: "A lease, utility account and ISP account held by the agent rather than a person. No instance found as of 6 December 2026.", maturity: research }
organs: [body, metabolism]
verified: 2026-12-06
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

[^survey]: Self-Hosted Community Survey 2025. <https://selfhosted-survey-2025.deployn.de/>
[^nbc]: NotebookCheck, "Apple Mac Mini M4 review", 15 Nov 2024. <https://www.notebookcheck.net/Apple-Mac-Mini-M4-review-Smaller-faster-and-louder.918832.0.html>
[^eia]: U.S. EIA, Electric Power Monthly, Table 5.6.A, September 2026 (preliminary). <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a>
[^apple]: Apple, Mac mini technical specifications, fetched 6 Dec 2026. <https://www.apple.com/mac-mini/specs/>
[^exo]: exo-explore/exo, README and releases, read 6 Dec 2026. <https://github.com/exo-explore/exo>
[^a5]: Artikel 5 e.V., "Hausdurchsuchung", 20 Aug 2024, corrected 12 Sep 2024. <https://artikel5ev.de/2024/08/20/hausdurchsuchung/>
[^xfinity]: Comcast, Xfinity Internet Acceptable Use Policy, effective 1 Feb 2021, read 6 Dec 2026. <https://www.xfinity.com/Corporate/Customers/Policies/HighSpeedInternetAUP>
[^saidi]: U.S. EIA, Electric Power Annual, Table 11.1, data for 2024. <https://www.eia.gov/electricity/annual/html/epa_11_01.html>
