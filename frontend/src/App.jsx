import { useState } from 'react';
import './App.css';

const SAMPLE = {
  input: 'The quick brown fox jumps over the lazy dog. Machine learning transforms how we process data.',
  steps: [
    { id: 'extract', type: 'extract', config: { keys: ['topic', 'summary'] } },
    { id: 'summarize', type: 'summarize', config: { maxWords: 15 } },
    { id: 'format', type: 'format', config: { template: 'Final: {{previous}}' } },
  ],
};

function App() {
  const [input, setInput] = useState(SAMPLE.input);
  const [steps, setSteps] = useState(JSON.stringify(SAMPLE.steps, null, 2));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    let stepsArr;
    try {
      stepsArr = JSON.parse(steps);
    } catch (e) {
      setResult({ success: false, error: 'Invalid steps JSON' });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/chain/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, steps: stepsArr }),
      });
      setResult(await res.json());
    } catch (e) {
      setResult({ success: false, error: e.message });
    } finally {
      setLoading(false);
    }
  };

  const loadSample = () => {
    setInput(SAMPLE.input);
    setSteps(JSON.stringify(SAMPLE.steps, null, 2));
    setResult(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="icon">🔗</span>
          <div>
            <h1>Prompt Chain</h1>
            <p>Sequential prompts · Context passing · LLM-ready</p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="section">
          <label>Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
            placeholder="Initial text to process..."
          />
        </div>

        <div className="section">
          <label>Steps (JSON) — extract, summarize, transform, format</label>
          <textarea
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            rows={12}
            spellCheck={false}
          />
        </div>

        <div className="controls">
          <button onClick={run} disabled={loading}>
            {loading ? 'Running...' : 'Run Chain'}
          </button>
          <button className="secondary" onClick={loadSample}>
            Load Sample
          </button>
        </div>

        {result && (
          <div className={`result ${result.success ? 'success' : 'error'}`}>
            <h3>{result.success ? '✓ Chain Complete' : '✗ Error'}</h3>
            {result.error && <p className="error-msg">{result.error}</p>}
            {result.output != null && (
              <div className="output">
                <h4>Output</h4>
                <pre>{result.output}</pre>
              </div>
            )}
            {result.trace && result.trace.length > 0 && (
              <div className="trace">
                <h4>Trace</h4>
                {result.trace.map((t, i) => (
                  <div key={i} className="trace-step">
                    <span className="step-id">{t.id}</span>
                    <span className="step-type">{t.type}</span>
                    {t.error ? (
                      <span className="step-error">{t.error}</span>
                    ) : (
                      <pre>{t.output}</pre>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <span>Prompt Chain · LLM Pipeline · 2035</span>
      </footer>
    </div>
  );
}

export default App;
