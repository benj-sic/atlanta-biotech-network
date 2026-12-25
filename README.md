# Atlanta Biotech Network

**Interactive full-screen map of Atlanta's biotech ecosystem.** Explore universities, startups, venture capital firms, research institutes, and their partnerships in an interactive D3.js force-directed graph, alongside the Atlanta tech dataset and Python NetworkX analysis scripts.

[![Checks](https://github.com/benj-sic/atlanta-biotech-network/actions/workflows/checks.yml/badge.svg)](https://github.com/benj-sic/atlanta-biotech-network/actions/workflows/checks.yml)
[![Node 18+](https://img.shields.io/badge/Node-18%2B-339933)](package.json)
[![MIT License](https://img.shields.io/badge/License-MIT-2563EB)](LICENSE)

[Live site](https://benj-sic.github.io/atlanta-biotech-network/) &nbsp; [Quickstart](#quickstart) &nbsp; [Routes](#routes) &nbsp; [Network analysis](#network-analysis)

## Quickstart

Requires Node.js 18 or newer.

```bash
git clone https://github.com/benj-sic/atlanta-biotech-network.git
cd atlanta-biotech-network
npm install
npm start
```

The development server opens at `http://localhost:3000` and renders the full-screen Atlanta Biotech Network with search, category filters, legend, theme switching, and node/connection detail panels.

To build and test locally:

```bash
npm test -- --watchAll=false
npm run build
```

`npm run build` computes the last commit date (`public/last-commit-date.json`) and initial zoom bounds (`public/optimal-zoom.json`), then writes the production bundle to `build/`.

## Routes

The deployed site opens directly into the full-screen Atlanta Biotech Network. Secondary views remain available by path:

| Route | View |
| --- | --- |
| `/` and `/biotech` | Full-screen Atlanta Biotech Network (default) |
| `/tech` | Full-screen Atlanta Tech Network |
| `/explore` | Step-by-step connection explorer (`?type=biotech` or `?type=tech`) |

## Network analysis

The [`network_analysis/`](network_analysis/README.md) directory contains the Python NetworkX scripts, centrality metrics (`network_analysis/data/biotech_network_metrics.csv`), summary report ([`ANALYSIS_RESULTS.md`](network_analysis/ANALYSIS_RESULTS.md)), and SVG plots.

```bash
cd network_analysis
pip install -r requirements.txt
python analyze_biotech_network.py
```

## Documentation and support

- [Network analysis guide](network_analysis/README.md)
- [Analysis results](network_analysis/ANALYSIS_RESULTS.md)
- Report data corrections or bugs in [GitHub Issues](https://github.com/benj-sic/atlanta-biotech-network/issues).

## License

Released under the [MIT License](LICENSE).
