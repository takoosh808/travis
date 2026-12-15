# Brainiac

A free educational website where students change a simulated brain the way a published model describes, then see what changes and why.

> **Status:** in development. Much of what is described below is planned and not built yet.
>
> **Disclaimer:** Brainiac is for education only. It does not diagnose, make patient-specific predictions or give treatment advice.

## X: What (scope)

Version 1.0 will include:

- **Simulator.** An 80-region whole-brain model ([neurolib](https://github.com/neurolib-dev/neurolib)) with four disorder presets: ALS first, then stroke, MS and Alzheimer's. Set the severity, stimulate brain regions and compare with a healthy brain. Every preset cites its source paper.
- **Adaptive learning.** Students predict an effect, run it and explain the result. Bayesian Knowledge Tracing tracks mastery of each concept and picks the next round.
- **AI tutor.** An open model explains the student's results using only the computed numbers and curated notes, with a rule-based fallback.
- **Classroom tools.** Teachers create classes, assign scenarios and see mastery dashboards.

Out of scope for v1.0: users under 13, LMS integration, neuron-level simulation and native mobile apps.

## Y: Why

Students usually learn brain disorders as lists of facts. They rarely get to experiment: change something in a brain and watch what happens to activity, rhythms and connectivity. Research simulators can do this, but they need programming skills. And teachers have no easy way to see which concepts each student actually understands.

Two priorities outrank features and deadlines: **accuracy** (no invented parameters, results or citations, and we say what a result does not show) and **availability** (the core app works with every backend off).

## Z: How

- **Precompute everything.** Simulations run ahead of time over a grid of settings, so there is no live simulation server.
- **Ship a static site.** React + Vite on Cloudflare Pages, targeting $0 hosting and one maintainer.
- **Keep one source of truth.** `presets.yaml` holds disorders and citations, `curriculum.yaml` holds concepts and activities.
- **Test the science first.** Expected-signature tests are written before the UI is polished.
- **Collect as little as possible.** No student emails or real names, and the LLM never receives student names or IDs.
- **Release in usable slices:**

| Release | Contents |
|---|---|
| v0.1 ALS demo | ALS preset, 3D brain, citations, no accounts |
| v0.2 Learn | Predict-Observe-Explain activities, mastery tracking |
| v0.3 Classroom | Accounts, classes, teacher dashboard |
| v0.4 Tutor | AI tutor with safety controls and fallback |
| v1.0 | All four presets, hardening, launch |

## More

- [Vision and scope](docs/00-vision-and-scope.md)
- [Backlog](docs/backlog.md)
- [Decision records](docs/decisions/)
