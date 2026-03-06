# AegisNet Simulation: NLP & Cognitive Computing Mapping

This document provides a detailed breakdown of the Natural Language Processing (NLP) and Artificial Intelligence components within the `AegisNet_Simulation` project. 

Because this project is designed as a standalone, ultra-fast frontend simulation of an enterprise security dashboard, it does not rely on heavy backend transformer models or external APIs. Instead, the project achieves an "NLP-like" experience using deterministic algorithms and dictionary lookups. 

Crucially, **these simulated features map directly to the Course Outcomes (CO) and Theory Modules** outlined in the Institute's NLP syllabus.

---

## 1. Automated Mitigation Engine ("Decision Making Systems")
### Maps to: Module 4 (Cognitive Computing & Real-World Applications), CO4

In a real-world enterprise setting, an Expert System might dynamically analyze an attack and generate a custom natural-language playbook for the Security Operations Center (SOC) team. In this simulation, that NLP capability is statically mocked to guarantee zero latency.

- **Syllabus Correlation (Module 4.2 & 4.3):** The syllabus covers *Expert Systems* and *Decision Making in AI* for domains like healthcare and finance. AegisNet simulates an Expert System in the Cybersecurity domain.
- **Architecture:** The NLP text generation is bypassed using a hardcoded Knowledge Base mappings file (`src/core/MitigationKB.ts`).
- **Mechanics:** When an attack is detected (e.g., `DoS`, `Backdoor`), the UI retrieves a predefined block of JSON containing natural language descriptions, severity tags, and exact bash/CLI commands (e.g., *"Immediately drop all packets from the offending source IP"*).

## 2. Threat Intelligence Enrichment & Entity Extraction
### Maps to: Module 2 (Machine Learning for NLP), CO2

A common NLP task in cybersecurity is Named Entity Recognition (NER), where unstructured threat data (tweets, hacker forums) is parsed to extract organizations, locations, and campaign names.

- **Syllabus Correlation (Module 2.3):** The syllabus covers *Named Entity Recognition (NER)*. AegisNet mocks the *output* of an NER pipeline.
- **Architecture:** The dashboard simulates this capability using a pseudo-random, deterministic seeding algorithm based on IP addresses (`src/core/ThreatIntelService.ts`).
- **Mechanics:** 
  - The application sums the octets of an IP address to create a "seed".
  - It uses this seed to deterministically map the IP to a specific adversarial nation (e.g., RU, CN), an Organization (e.g., "Rostelecom AS12389"), and specific Campaign tags.
  - The "Named Entities" (like "APT28 Recon Op" or "BlackCat ALPHV") are pulled from hardcoded arrays (`ATTACK_CAMPAIGNS`), simulating the end-result of advanced text mining and topic modeling (Module 2.4).

## 3. Explainable AI (XAI) & Anomaly Explanation
### Maps to: Module 3 (Deep Learning for NLP), CO3

Explainable AI often involves generating human-readable sentences explaining *why* a machine learning model made a specific prediction, ensuring transparency and addressing bias.

- **Syllabus Correlation (Module 3.3):** The syllabus covers *Ethical Considerations: Bias in NLP models, Fairness in AI*. Explaining model decisions is a core part of addressing fairness.
- **Architecture:** Instead of feeding model weights into a Transformer (Module 3.2) to generate a paragraph of text, the dashboard uses visual metrics directly calculated from the frontend ML model.
- **Mechanics:** 
  - The simulation uses a local **Isolation Forest** anomaly detection algorithm (`src/core/IsolationForest.ts`) trained on network packet features.
  - When an anomaly is detected, the XAI engine calculates the **Z-Score** (deviation from the baseline mean) for each feature.
  - These numerical deviations are rendered directly into the UI in the `ForensicsModal.tsx` component, allowing the human operator to verify the algorithmic decision without relying on a black-box text generator.

## 4. SOC Assistant Chatbot (Dialog Systems)
### Maps to: Module 4 & Module 3 (Conversational AI), CO4

To fulfill the requirements of designing a rule-based or model-based chatbot capable of handling basic conversation flow (Laboratory Experiment 10), the dashboard includes an interactive SOC Assistant.

- **Architecture:** The chatbot utilizes the `natural` JavaScript library to run an Intent Classifier directly in the browser.
- **Mechanics:** 
  - The engine uses a Naive Bayes classifier trained on four core intents: `Greeting`, `Status`, `Mitigation`, and `Explanation`.
  - When the user types an input, the NLP engine tokenizes and stems the phrase, classifies the intent, and provides a context-aware response based on the live security state of the dashboard.

## 5. Dark Web Threat Feed (TF-IDF & Text Classification)
### Maps to: Module 2 (Feature Engineering & Sentiment/Classification), CO2

Cybersecurity platforms rely heavily on unstructured text analysis to parse hacker forums and dark web posts for impending threats.

- **Syllabus Correlation:** Fulfills Laboratory Experiments 3, 5, and 6 (constructing classifiers using TF-IDF and supervised learning labeling).
- **Architecture:** The `ThreatFeed` component continuously ingests mocked raw forum text and processes it through a local `natural` Naive Bayes classifier.
- **Mechanics:** 
  - Sentences (e.g., "looking to buy a botnet capable of 500Gbps SYN floods") are tokenized, stop-words are ignored, and TF-IDF (Term Frequency-Inverse Document Frequency) weights are evaluated.
  - The model classifies the text into one of three threat levels (`High_Threat`, `Medium_Threat`, `Benign`) and instantly streams it to the dashboard UI.

## 6. Real-Time Part-of-Speech (POS) Tagging
### Maps to: Module 1 (Introduction to NLP), CO1

Identifying the grammatical building blocks of sentences (syntax and semantics) is foundational to NLP.

- **Syllabus Correlation:** Directly satisfies Laboratory Experiments 1 and 2 (Tokenization to segment text into units, and POS Tagging to identify grammatical structures).
- **Architecture:** The simulation utilizes `compromise` (a lightweight JS NLP parsing library).
- **Mechanics:** 
  - Whenever the Automated Mitigation Engine generates a protective command playbook, the sentence is parsed in real-time.
  - The raw sentence is broken into tokens, and the engine assigns POS tags. The UI dynamically styles the sentence, highlighting **Verbs/Actions** (Red) and **Nouns/Targets** (Blue), demonstrating live lexical analysis.

---

## Technical Summary 

By blending incredibly fast, deterministic algorithms (like pseudo-random IP seeding for Threat Intel) alongside **TRUE embedded Natural Language Processing pipelines** (like Naive Bayes intent classification and live POS lexical tagging), the `AegisNet_Simulation` project successfully creates an intelligent, responsive frontend that comprehensively satisfies the theoretical AI patterns and specific Laboratory Experiments outlined in the NLP syllabus.
