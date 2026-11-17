---
title: "What drives the cost of an AI project"
description: "Scope, data, integrations, evaluation and run costs: how to budget an AI project, compare pricing models and estimate ROI before you sign."
date: "2026-11-17"
topic: "AI Consulting"
locale: "en"
slug: "what-drives-ai-project-cost"
key: "ai-project-cost"
draft: false
author: "Jean-David Collard"
faq:
  - question: "How much does an AI project cost?"
    answer: "It depends on the work being automated, the state of the data, the integrations required and the quality bar for acceptance. Budget the build and the run separately, add the time your own team will spend, and ask for a quote that writes down its assumptions, exclusions and how changes are priced."
  - question: "How much does it cost to build an AI app?"
    answer: "An AI app describes an interface, not a scope. An app that answers from public documentation and one that reads customer records and takes actions in your systems are different builds. Define the data sources, the actions allowed, the users and the acceptable errors before asking for a price."
  - question: "What are the ongoing costs of running an AI system?"
    answer: "Model usage, hosting, storage, monitoring and the agreed maintenance, plus the time your people spend reviewing flagged cases. Model prices move quickly, so budget usage per completed case."
  - question: "Is fixed price or time and materials better for an AI project?"
    answer: "Fixed price suits a scope that is understood, provided the data and integration assumptions are written down with a change process. Time and materials suits uncertain work, with a cap, regular reporting and a clear outcome for each phase."
  - question: "How do you calculate the ROI of an AI project before you start?"
    answer: "Measure what the workflow costs today, then compare it with the full run cost of the proposed system over the same period, human review included. Keep hours freed, cash saved and new revenue apart, and use cautious assumptions rather than a promised gain."
  - question: "Does NODINA publish its prices?"
    answer: "No. NODINA works from a tailored written proposal with scope, deliverables, responsibilities and price, without an equity stake or recruitment fees. Operations and maintenance are agreed in the proposal."
---

The cost of an AI project is what it takes to build a system and keep it running within its agreed scope. It is driven less by the model than by the work being automated, the state of your data, the integrations, and the quality bar for acceptance. Quotes are only comparable when they price the same scope.

Search for the question and you will find price ranges, often wide ones, published by firms that have never seen your workflow. A range can't tell you whether the number includes connecting to your ERP, building the set of test cases, or the person on your team who will review exceptions for the first months. Those are the lines that move a budget.

## What actually drives the build cost?

### The unit of work and its exceptions

Start with one unit of work you can point to: a support ticket triaged, a contract reviewed, an order entered. The cost grows with what the system is allowed to do on its own. Suggesting a category for an incoming contract is one project; updating the contract record and notifying its owner is another, because the system now needs write permissions, limits, a way to recover from a failure and a record of why it acted. Every exception you keep in scope needs an answer the system can follow. If you are still deciding which workflow comes first, start with [how to pick the first process to automate](/en/blog/first-process-to-automate/).

### The state of your data

Data that exists is not data that is ready. Contradictory versions, scanned pages, missing permissions and business rules that live only in someone's head all add preparatory work. Ask the firm to examine a representative sample before committing to a number, and to write its data assumptions into the proposal, so that a surprise becomes a change discussion rather than a dispute.

### Integrations

Reading a weekly export and writing into your CRM as events happen are different builds. The second involves authentication, rate limits, duplicate records and a plan for when the target system is down. Ask the team to trace one case from the moment it arrives to the screen where your people pick it up.

### The quality bar

How good does the result need to be, and who decides? Building a set of real cases with expected outcomes, running the system against them and fixing what fails is part of the build. The bar should follow the cost of an error: a suggested category that a person confirms needs far less scaffolding than an action that moves money.

### Rollout

Accounts, training, support during the first weeks and the time your own experts spend testing all have a cost. A quote that leaves them to you can look cheaper while asking more of your team.

None of this is new. In 2015, a group of Google engineers wrote in [Hidden Technical Debt in Machine Learning Systems](https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html) that only a small fraction of a real-world ML system is the ML code, and that "the required surrounding infrastructure is vast and complex." The paper predates today's language models and dealt with systems trained in-house. We still find it the right expectation to bring to an AI quote: the model call is rarely where most of the build effort goes.

## Build cost and run cost are two budgets

The price of building a system says little about what it will cost to operate. Ask for the two to be separated, even in a bundled offer.

| Line | Build and launch | Running it |
|---|---|---|
| Data | Examine sources, set up access, prepare the initial set | Keep sources current, follow permission changes |
| Software | Build the workflow, connect your systems | Maintain connectors and dependencies within the agreed scope |
| Model usage | Development and evaluation runs | Usage billed by volume and by the size of inputs and outputs |
| Evaluation | Write test cases, run acceptance | Re-test after changes to data, prompts or models |
| Infrastructure | Environments and deployment | Hosting, monitoring, logs |
| People | Scoping, testing, training | Reviewing flagged cases, owning the workflow |

Model prices are among the least stable lines in that table. Stanford HAI's [2025 AI Index](https://hai.stanford.edu/ai-index/2025-ai-index-report) reports that the inference cost for a system performing at the level of GPT-3.5 dropped over 280-fold between November 2022 and October 2024. That measures the price of a fixed capability over a specific period. It is not a forecast, and it does not mean your bill falls by the same factor: a cheaper model that needs three calls and a long context for each case can cost more per case than one call to a pricier model. Budget model usage per completed case, keep the price per call as a variable, and revisit it.

## Fixed price, time and materials, retainer

**Fixed price** sets one amount for a defined scope. The provider carries the estimating risk, which is why a fixed price on an AI project is only as solid as the assumptions written beside it, about data, integrations and acceptance, along with the process that applies when one turns out to be wrong. It suits work whose scope is understood. When it isn't, a short investigation priced on its own, ending in a decision, can come first.

**Time and materials** bills the time actually spent at agreed rates. It absorbs uncertainty well and puts the estimating risk on you, so it needs a cap or a review point, regular reporting and a clear outcome for each phase.

**A retainer** pays a recurring fee for reserved capacity or an ongoing service. It fits the run phase: monitoring, adjustments, new cases as the workflow changes. Ask exactly what it includes and what happens to capacity you don't use.

A proposal can combine them, for example a fixed price for the build and a retainer for operations. What matters is that each part names what it covers.

## How to estimate ROI before you start

Measure what the problem costs today before estimating what a system would save. Count the volume and the time actually spent, with ordinary cases and exceptions kept apart, then add rework and any tools used only for this workflow:

**current cost = time spent × loaded hourly cost + directly attributable costs**

Agree the loaded hourly cost with your finance team and document the period and method. If errors have a known cost, a late-payment penalty or a credit note for example, isolate it and show how it was established.

Then compare that baseline with the run cost of the proposed system over the same period, including human review and the cases it won't handle. Hours freed become savings only if a cost actually goes away; otherwise they are capacity, which may still be worth having. Revenue gains need their own testable assumption. Run a cautious scenario, vary the unknowns (volume, review time, exception rate), and you will see which measurement to collect before you decide.

## A hypothetical example: two versions of a support assistant

Imagine a company whose support team answers order questions by email. Version one drafts a reply from the help center and the order status; an agent reads it, edits if needed and sends it. Version two also issues refunds below a set amount directly in the billing system.

On screen, they look almost identical. Underneath, version two needs write access to billing, refund limits, the fraud checks the team already applies, handling for a refund that fails halfway and a set of test refund decisions signed off by someone with authority. Its run cost includes reviewing the refunds it flags.

The useful question is which one pays back. If most of the agents' time goes into finding order details and writing the answer, version one may capture most of the value with a much smaller build. This is a hypothetical example, not a NODINA client or measured result.

## What to send so that quotes are comparable

Give every firm you consult the same brief:

- the workflow, its owner and what it costs today;
- volumes, users and the main exceptions;
- data sources, known gaps and the systems to connect;
- the first scope, with the actions allowed and those excluded;
- the acceptance cases and who signs off;
- build and run costs requested separately, with the assumptions behind each;
- what stays with your team and how changes will be decided.

Our guide to [evaluating an AI consulting firm](/en/blog/how-to-evaluate-ai-consulting-firm/) covers the questions to ask about the team behind the number.

## How NODINA prices

We don't publish a rate card. Each engagement is priced through a written proposal that states scope, deliverables, responsibilities and price, with no equity stake and no recruitment fees. Our [custom AI solutions offer](/en/custom-ai-solutions/) starts with a scoped plan: the process to improve, the data involved, the constraints and the criteria that define success. If an off-the-shelf tool already does the job, we tell you. Operations and maintenance are written into the proposal rather than implied by the build price.

Which workflow costs you the most today? [Describe how it runs now, its volumes and its exceptions](/en/contact/?offer=systems) so we can agree on a first scope.
