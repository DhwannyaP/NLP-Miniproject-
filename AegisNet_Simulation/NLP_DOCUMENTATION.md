# AegisNet NLP: An Intelligent Cybersecurity Dashboard

This document details the Natural Language Processing (NLP) and Cognitive Computing core of the AegisNet Simulation project. The platform demonstrates how modern AI can be natively embedded into an enterprise dashboard to drastically reduce the cognitive load on Security Operations Center (SOC) analysts.

All algorithms execute directly within the frontend architecture, proving the viability of Information Extraction, Text Representation, and Intent Classification without relying on black-box external API calls.

These features map directly to standard Academic NLP Syllabuses and laboratory experiments.

---

## 1. Information Retrieval: Semantic Incident Search
**Curriculum Mapping:** Vector Space Models, Term Frequency-Inverse Document Frequency (TF-IDF), Cosine Similarity.

Traditional SOC tools limit analysts to exact keyword searches (e.g., searching "UDP" to find UDP floods). AegisNet implements a fully native **Semantic Search Engine**.
- **The Algorithm:** The engine tokenizes all historical incident reports and normalizes the text. It then calculates the global **IDF** (Inverse Document Frequency) for the corpus and the local **TF** (Term Frequency) for each document, projecting the documents into a high-dimensional mathematical vector space.
- **The Execution:** When an analyst searches for *"repeated failed logins from external IP"*, the engine converts the query into a TF-IDF vector, calculates the **Cosine Similarity** (the mathematical angle) against all known incidents, and ranks them. It intelligently catches "SSH Brute Force" as a 90%+ match despite no exact keyword overlaps.

## 2. Information Extraction: Named Entity Recognition (NER)
**Curriculum Mapping:** Named Entity Recognition, Lexical Analysis, Ontological Dictionaries.

Raw Dark Web intelligence is unstructured and difficult to parse quickly. AegisNet natively performs Information Extraction to highlight specific adversarial assets.
- **The Algorithm:** Leveraging the `compromise` NLP library, the `NERTagger` process scans incoming socket data.
- **The Execution:** Using custom cybersecurity dictionaries, the engine maps tokens into predefined ontological buckets. Live text is instantly tagged with high-visibility badges such as `[MALWARE: ransomware]`, `[ATTACK_VECTOR: 0-day]`, or `[ORGANIZATION: cisco]`. This demonstrates a foundational NLP pipeline: Tokenization $\to$ Stemming $\to$ Entity Tagging.

## 3. Text Classification: Dark Web Threat Triage
**Curriculum Mapping:** Text Classification, Sentiment Analysis, Supervised Machine Learning (Naive Bayes).

- **The Algorithm:** To fulfill requirements for supervised text classification, the system uses a custom-built, browser-safe **Naive Bayes Classifier** featuring Laplace smoothing to handle unknown tokens gracefully.
- **The Execution:** The model is pre-trained on a corpus of labeled hacker communications. Real-time forum payloads (e.g., *"looking to buy a botnet capable of 500Gbps SYN floods"*) are tokenized, evaluated probabilistically against the mathematical priors, and instantly classified as `HIGH_THREAT`, `MEDIUM_THREAT`, or `BENIGN`.

## 4. Lexical Analysis: Real-Time POS Tagging
**Curriculum Mapping:** Part-of-Speech (POS) Tagging, Grammar Analysis.

- **The Algorithm:** Mitigation playbooks can be long and complex. To assist the human operator in rapid response, the simulation performs dynamic grammar analysis using `compromise`.
- **The Execution:** Every generated sentence in the Automated Mitigation Engine is parsed. The system visually isolates the syntactical structure: **Verbs/Actions** (the operational commands like *"drop"*, *"block"*, *"execute"*) are highlighted in Red, while **Nouns/Targets** (the affected assets like *"packets"*, *"IP"*) are highlighted in Blue.

## 5. Conversational AI: SOC Assistant Chatbot
**Curriculum Mapping:** Dialog Systems, Intent Classification, Cognitive Computing.

- **The Algorithm:** A rule-based conversational agent serves as the primary AI interface. 
- **The Execution:** The chatbot utilizes a Naive Bayes backend to perform Intent Classification (`Greeting`, `Status`, `Mitigation`, `Explanation`). By tracking the live context state of the React application (e.g., active alerts, current throughput), the Assistant dynamically responds to natural language queries like *"How many packets are blocked right now?"*, fulfilling the requirement for stateful interaction in NLP systems.

---

### Conclusion
AegisNet transforms theoretical mathematical models (Cosine Similarity, TF-IDF, Naive Bayes priors) into a highly practical, interactive UI. It stands as a comprehensive demonstration of how Information Retrieval and Extraction NLP pipelines act as a force-multiplier in modern cybersecurity defense.
