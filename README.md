# 🔗 Prompt Chain

> **Sequential prompt orchestration** — Chain prompts and transforms. Each step receives the previous output. Built for 2035-style LLM pipelines.

[![Chain](https://img.shields.io/badge/AI-Prompt%20Chain-0B3D91?style=flat-square)](https://github.com)
[![Architecture](https://img.shields.io/badge/Architecture-Sequential%20Pipeline-61DAFB?style=flat-square)](https://github.com)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Extending](#-extending)

---

## 🌟 Overview

This project implements a **prompt chain** executor:

| Feature | Description |
|---------|-------------|
| **Chain Definition** | Ordered steps: extract, summarize, transform, format |
| **Context Passing** | Each step receives `{ input, previous }` |
| **Step Types** | `extract`, `summarize`, `transform`, `format`, `custom` |
| **Mock Execution** | Works without LLM; swap in OpenAI/Anthropic |

### Key Features

- **Template Variables** — `{{input}}`, `{{previous}}` in step config
- **Sequential Execution** — Step N runs after step N-1
- **Extensible** — Add custom step handlers
- **Trace** — Full output per step for debugging

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CHAIN API                                    │
│  • POST /run — Execute chain with initial input                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     EXECUTOR                                     │
│  • For each step: resolve template → run handler → store output  │
│  • context = { input, previous, steps: [...] }                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     STEP HANDLERS                                │
│  extract, summarize, transform, format (mock or LLM)              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+

### Install & Run

```bash
cd 06-prompt-chain
npm run install:all
npm run backend   # :4011
npm run frontend  # :4012
```

Open **http://localhost:4012**

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/chain/run` | Run chain (body: `{ input, steps }`) |
| `GET` | `/api/chain/history` | Execution history |

---

## ⚙️ Extending

See `ARCHITECTURE.md` for:
- LLM integration
- Conditional steps
- Parallel branches

---

## 📜 License

MIT
