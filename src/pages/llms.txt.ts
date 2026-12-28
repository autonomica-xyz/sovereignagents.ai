import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://sovereignagents.ai';

export const GET: APIRoute = async () => {
  const [organs, technologies, specimens, builders, developments] = await Promise.all([
    getCollection('organs'),
    getCollection('technologies'),
    getCollection('specimens'),
    getCollection('builders'),
    getCollection('developments'),
  ]);

  organs.sort((a, b) => a.data.order - b.data.order);
  technologies.sort((a, b) => a.data.order - b.data.order);
  specimens.sort((a, b) => b.data.level - a.data.level || a.data.name.localeCompare(b.data.name));

  const lines: string[] = [
    '# Sovereign Agents',
    '',
    '> A field guide and reference on how autonomous AI agents survive without an owner: the blueprint, the ecosystem, and the technology. Published by Autonomica (https://autonomica.xyz/).',
    '',
    '## Core Sections',
    `- [Home](${SITE}/): Overview and anatomy of a sovereign agent`,
    `- [Blueprint](${SITE}/blueprint/): The 5-axis framework, 6 sovereignty levels, anatomy, and build path`,
    `- [Framework](${SITE}/blueprint/framework/): Five sovereignty axes (privacy, custody, funding, continuity, independence) and levels 0-5`,
    `- [Anatomy](${SITE}/blueprint/anatomy/): The organs a sovereign agent needs to survive`,
    `- [Build Path](${SITE}/blueprint/build-path/): Practical sequence for building a sovereign agent`,
    `- [Ecosystem](${SITE}/ecosystem/): Live tracker of agents, frameworks, builders, and developments`,
    `- [Specimen Tracker](${SITE}/ecosystem/tracker/): ${specimens.length} agents and frameworks rated on the 5 axes`,
    `- [Builders](${SITE}/ecosystem/builders/): ${builders.length} organisations, labs, and protocols building the stack`,
    `- [Developments](${SITE}/ecosystem/developments/): ${developments.length} dated milestones, attacks, and research updates`,
    `- [Methodology](${SITE}/ecosystem/methodology/): Scoring criteria and verification rules`,
    `- [Technology](${SITE}/technology/): ${technologies.length} underlying technologies assessed for maturity`,
    `- [About](${SITE}/about/): Editorial principles, sources, and contact`,
    '',
    '## Blueprint: Organs',
    ...organs.map((o) => `- [${o.data.title}](${SITE}/blueprint/anatomy/${o.id}/): ${o.data.role}`),
    '',
    '## Technology Reference',
    ...technologies.map((t) => `- [${t.data.title}](${SITE}/technology/${t.id}/) (${t.data.maturity}): ${t.data.summary}`),
    '',
    '## Ecosystem: Rated Specimens',
    ...specimens.map((s) => `- [${s.data.name}](${SITE}/ecosystem/tracker/${s.id}/) (Level ${s.data.level}, ${s.data.status}): ${s.data.summary}`),
    '',
    '## Machine-Readable Endpoints',
    `- [Sitemap](${SITE}/sitemap.xml)`,
    `- [Search Index JSON](${SITE}/search-index.json)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
