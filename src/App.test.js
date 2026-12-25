import fs from 'fs';
import path from 'path';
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

describe('Theme CSS custom properties', () => {
  test('index.css defines required dark and light theme variables used by NetworkOnly and ThemeToggle', () => {
    const indexCss = fs.readFileSync(path.join(__dirname, 'index.css'), 'utf8');
    const rootMatch = indexCss.match(/:root\s*\{([^}]*)\}/);
    const lightMatch = indexCss.match(/\[data-theme="light"\]\s*\{([^}]*)\}/);

    expect(rootMatch).not.toBeNull();
    expect(lightMatch).not.toBeNull();

    const requiredVars = [
      '--bg-primary',
      '--bg-secondary',
      '--bg-tertiary',
      '--bg-quinary',
      '--text-primary',
      '--text-secondary',
      '--text-accent',
      '--text-accent-hover',
      '--border-primary',
      '--border-secondary',
      '--input-bg',
      '--success-bg',
    ];

    for (const cssVar of requiredVars) {
      expect(rootMatch[1]).toContain(`${cssVar}:`);
      expect(lightMatch[1]).toContain(`${cssVar}:`);
    }
  });
});
