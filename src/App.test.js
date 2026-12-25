import { atlantaBiotechEcosystem } from './atlanta_biotech_data';
import { atlantaTechEcosystem } from './atlanta_tech_data';

describe('Atlanta ecosystem datasets', () => {
  test('biotech dataset has non-empty nodes and links with valid endpoints', () => {
    const { nodes, links } = atlantaBiotechEcosystem;
    expect(nodes.length).toBeGreaterThan(0);
    expect(links.length).toBeGreaterThan(0);

    const nodeIds = new Set(nodes.map((node) => node.id));
    expect(nodeIds.size).toBe(nodes.length);

    for (const link of links) {
      expect(nodeIds.has(link.source)).toBe(true);
      expect(nodeIds.has(link.target)).toBe(true);
    }
  });

  test('tech dataset has non-empty nodes and links with valid endpoints', () => {
    const { nodes, links } = atlantaTechEcosystem;
    expect(nodes.length).toBeGreaterThan(0);
    expect(links.length).toBeGreaterThan(0);

    const nodeIds = new Set(nodes.map((node) => node.id));
    expect(nodeIds.size).toBe(nodes.length);

    for (const link of links) {
      expect(nodeIds.has(link.source)).toBe(true);
      expect(nodeIds.has(link.target)).toBe(true);
    }
  });
});
