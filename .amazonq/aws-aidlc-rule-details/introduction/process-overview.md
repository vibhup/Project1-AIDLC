# AI-DLC Workflow Overview

## The Workflow:
• **Requirements Assessment** → **Stories** → **Architecture Choice** → **Design** → **Setup** → **Code Plan** → **Code Implementation**

## Your Team's Role:
• **Collaborate together** to answer questions in planning documents using [Answer]: tags
• **Work as a team** to review and approve each phase before proceeding
• **Collectively decide** on architectural approach (monolith vs microservices)
• **Important**: This is a team effort - involve relevant stakeholders for each phase

## My Role:
```
┌─────────────┐    ┌─────────────────┐    ┌─────────────┐    ┌─────────────────┐
│ Create Plan │───▶│ Seek            │───▶│ Modify Plan │───▶│ Implement Plan  │
│             │    │ Clarification   │    │             │    │                 │
└─────────────┘    └─────────────────┘    └─────────────┘    └─────────────────┘
       ▲                                                                 │
       │                                                                 │
       └─────────────────────────────────────────────────────────────────┘
```

## AI-DLC Workflow:
```
    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
    │ Intent Statement│    │   Requirements  │    │   Mixed Input   │
    │   (New Project) │    │    Document     │    │  (Any Format)   │
    └─────────────────┘    │ (Existing Reqs) │    └─────────────────┘
            │              └─────────────────┘           │
            │                      │                     │
            └──────────────────────┼─────────────────────┘
                                   ▼
                         ┌───────────────────┐
                         │    Requirements   │
                         │     Assessment    │
                         │ (Q Intelligence)  │
                         └───────────────────┘
                                   │
                                   ▼
                         ┌─────────────────┐
                         │    User Story   │
                         │     Planning    │
                         └─────────────────┘
                                   │
                                   ▼
                         ┌─────────────────┐
                         │    User Story   │
                         │    Development  │
                         └─────────────────┘
                                   │
                                   ▼
                         ┌─────────────────┐
                         │   Architecture  │
                         │    Decision     │
                         └─────────────────┘
                                   │
            ┌─── Modular Monolith ───┼─── Microservices ──┐
            │                        │                    │
            ▼                        │                    ▼
    ┌─────────────────┐              │           ┌─────────────────┐
    │ Design Planning │              │           │ Split Into      │
    └─────────────────┘              │           │ Units of Work   │
            │                        │           └─────────────────┘
            ▼                        │                   │
    ┌─────────────────┐              │                   ▼
    │Design Generation│              │          ┌─────────────────┐
    │                 │              │          │   For Each Unit │
    │ Domain Model +  │              │          │  (Independent)  │
    │ Module Story Map│              │          │ ┌─────────────┐ │
    └─────────────────┘              │          │ │   Design    │ │
            │                        │          │ └─────────────┘ │
            ▼                        │          │        ↓        │
    ┌─────────────────┐              │          │ ┌─────────────┐ │
    │ NFR + Setup     │              │          │ │NFR Planning │ │
    │   Planning      │              │          │ └─────────────┘ │
    └─────────────────┘              │          │        ↓        │
            │                        │          │ ┌─────────────┐ │
            ▼                        │          │ │NFR Implement│ │
    ┌─────────────────┐              │          │ └─────────────┘ │
    │ NFR + Setup     │              │          │        ↓        │
    │Implementation   │              │          │ ┌─────────────┐ │
    └─────────────────┘              │          │ │Code Planning│ │
            │                        │          │ └─────────────┘ │
            ▼                        │          │        ↓        │
    ┌─────────────────┐              │          │ ┌─────────────┐ │
    │ Code Plan       │              │          │ │Code Impl    │ │
    │  Generation     │              │          │ └─────────────┘ │
    └─────────────────┘              │          └─────────────────┘
            │                        │
            ▼                        │
    ┌─────────────────┐              │
    │ Code            │              │
    │Implementation   │              │
    │(Per Module)     │              │
    └─────────────────┘              │
```