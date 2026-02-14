/**
 * Prompt Chain Executor — Sequential step execution
 *
 * Each step receives { input, previous, steps } and returns output.
 */

function resolveTemplate(template, ctx) {
  if (!template || typeof template !== 'string') return template;
  return template
    .replace(/\{\{input\}\}/g, ctx.input ?? '')
    .replace(/\{\{previous\}\}/g, ctx.previous ?? '')
    .replace(/\{\{steps\.(\w+)\}\}/g, (_, id) => {
      const s = ctx.steps?.find((x) => x.id === id);
      return s?.output ?? '';
    });
}

const HANDLERS = {
  extract: (config, ctx) => {
    const text = String(ctx.previous ?? ctx.input ?? '');
    const keys = config.keys || ['content'];
    const words = text.split(/\s+/).filter(Boolean);
    const mock = keys.reduce((o, k) => {
      o[k] = words.slice(0, 5).join(' ');
      return o;
    }, {});
    return JSON.stringify(mock, null, 2);
  },

  summarize: (config, ctx) => {
    const text = String(ctx.previous ?? ctx.input ?? '');
    const max = config.maxWords ?? 30;
    const words = text.split(/\s+/).filter(Boolean);
    return words.slice(0, max).join(' ') + (words.length > max ? '...' : '');
  },

  transform: (config, ctx) => {
    const text = String(ctx.previous ?? ctx.input ?? '');
    const op = (config.op || 'upper').toLowerCase();
    if (op === 'upper') return text.toUpperCase();
    if (op === 'lower') return text.toLowerCase();
    if (op === 'reverse') return text.split('').reverse().join('');
    return text;
  },

  format: (config, ctx) => {
    const template = config.template ?? '{{previous}}';
    return resolveTemplate(template, ctx);
  },

  custom: (config, ctx) => {
    const prompt = resolveTemplate(config.prompt ?? '{{previous}}', ctx);
    return `[Mock] Processed: ${prompt.slice(0, 100)}${prompt.length > 100 ? '...' : ''}`;
  },
};

export async function runChain(input, steps) {
  const trace = [];
  let previous = input;

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const handler = HANDLERS[step.type] || HANDLERS.custom;
    const ctx = {
      input,
      previous,
      steps: trace.map((t) => ({ id: t.id, output: t.output })),
    };

    try {
      const output = await Promise.resolve(handler(step.config || {}, ctx));
      trace.push({ id: step.id || `step_${i}`, type: step.type, output });
      previous = output;
    } catch (e) {
      trace.push({ id: step.id || `step_${i}`, type: step.type, error: e.message });
      return { success: false, trace, error: e.message };
    }
  }

  return {
    success: true,
    output: previous,
    trace,
  };
}
