# ReclaimCore: Intelligent Campus Lost & Found
**Version:** 1.0.0-PROTOTYPE
**Engine:** Gemini 2.0 Flash Hybrid Reasoning

## 1. Matching Engine Architecture
The system utilizes a multi-tiered scoring algorithm:
- **Base Score:** Category match (0.4) + Geospatial proximity (0.3).
- **AI Boost:** Semantic & Visual analysis (0.4).
- **Threshold:** A minimum score of **0.75** is required for an automatic match.

## 2. Security Protocols
- **Information Asymmetry:** Descriptions are cross-referenced to detect "Description Poisoning" (Social Engineering).
- **Reputation Collusion Guard:** Prevents "Reputation Farming" by tracking user-pair interaction history.

## 3. Gemini 2.0 Flash Integration
The system leverages Gemini 2.0 Flash for:
- **Semantic Reasoning:** Identifying item synonyms.
- **Vision Verification:** Comparing reference photos for unique identifiers (e.g., "Spider-Man sticker").
- **Simulation Mode:** Decoupled testing environment for architectural validation.

## 4. Tech Stack
- **Runtime:** Node.js v24+
- **Logic:** TypeScript
- **Testing:** Vitest
- **AI SDK:** @google/generative-ai
