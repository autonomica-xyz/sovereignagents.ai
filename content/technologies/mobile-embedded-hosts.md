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
verified: 2026-12-14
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

[^hermes]: hermes-openwrt README and feed release `hermes-agent` 0.21.5-r28; repository created 8 Sep 2026, last pushed 5 Dec 2026, read 12 Dec 2026. <https://github.com/TAIPANBOX/hermes-openwrt>
[^claw]: RouterClaw README; repository created 13 Jul 2026, last pushed 18 Jul 2026. <https://github.com/root643/routerclaw>
[^beryl]: GL.iNet, Beryl AX product page; ServeTheHome review, 9 Jan 2026. <https://www.gl-inet.com/products/gl-mt3000/> <https://www.servethehome.com/gl-inet-beryl-ax-gl-mt3000-travel-router-review/3/>
[^eia]: U.S. EIA, Electric Power Monthly Table 5.6.A, September 2026, released 24 Nov 2026; 2026 values are preliminary. Annual figures are derived at 8,760 hours. <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a>
[^pocket]: Pocket AI Lab benchmarks, app 1.2.0, runs 3 Sep–23 Oct 2026. <https://ananasdda.github.io/pocket-ai-lab/benchmarks>
[^android]: Android Developers, foreground service timeouts, updated 9 Dec 2026. <https://developer.android.com/develop/background-work/services/fgs/timeout>
[^gsma]: GSMA, eSIM: how it works. <https://www.gsma.com/solutions-and-impact/technologies/esim/how-it-works/>
[^nhtsa]: NHTSA, vehicle cybersecurity. <https://www.nhtsa.gov/technology-innovation/vehicle-cybersecurity>
