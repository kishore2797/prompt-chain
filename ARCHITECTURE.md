# Prompt Chain — Architecture

## Design Philosophy

This system implements **sequential prompt orchestration** inspired by:
- **LangChain** — Chains, prompts, output parsers
- **DSPy** — Programmatic prompt optimization
- **Prompt flow** — Multi-step pipelines

We use **mock handlers** for demo. Swap in real LLM calls per step.

---

## 1. Chain Definition

```json
{
  "input": "User's initial text",
  "steps": [
    { "id": "s1", "type": "extract", "config": { "keys": ["topic"] } },
    { "id": "s2", "type": "summarize", "config": { "maxWords": 50 } },
    { "id": "s3", "type": "format", "config": { "template": "Summary: {{previous}}" } }
  ]
}
```

---

## 2. Context

Each step receives:
- `input` — Original chain input
- `previous` — Output of previous step (or input for step 0)
- `steps` — Array of prior step outputs

---

## 3. Step Handlers (Mock)

| Type | Mock Behavior |
|------|---------------|
| `extract` | Simulate key extraction (first N words) |
| `summarize` | Truncate to maxWords |
| `transform` | Apply op: upper, lower, reverse |
| `format` | Replace {{previous}} in template |

---

## 4. LLM Integration

Replace mock with:
```js
const response = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: resolvedPrompt }]
});
return response.choices[0].message.content;
```
