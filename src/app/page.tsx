'use client';

import { useState } from 'react';

const PROMPT_TEMPLATE = `You are a customer analytics expert. Generate a Customer Lifetime Value (CLV) analysis:

AVERAGE ORDER VALUE: {aov}
PURCHASE FREQUENCY: {frequency}
CUSTOMER LIFESPAN: {lifespan}
ACQUISITION COST: {cac}
MARGIN PER CUSTOMER: {margin}

Generate:
1. CLV calculation with formula breakdown
2. Cohort analysis approach
3. Sensitivity table (CLV at different retention rates)
4. Segment-wise CLV comparison
5. CAC:CLV ratio recommendations
6. Key insights and strategic implications`;

export default function CLVCalculator() {
  const [aov, setAov] = useState('');
  const [frequency, setFrequency] = useState('');
  const [lifespan, setLifespan] = useState('');
  const [cac, setCac] = useState('');
  const [margin, setMargin] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!aov || !frequency || !lifespan) { setError('Please fill in AOV, frequency, and lifespan.'); return; }
    setLoading(true); setError('');
    const prompt = PROMPT_TEMPLATE.replace('{aov}', aov).replace('{frequency}', frequency).replace('{lifespan}', lifespan).replace('{cac}', cac).replace('{margin}', margin);
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || 'No output generated.');
    } catch { setError('Failed to generate.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">Customer Lifetime Value Calculator</h1>
        <p className="text-slate-400 mb-8">Generate CLV models with cohort analysis, sensitivity tables, and CAC:CLV ratios.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-4">
            <div><label className="block text-sm text-slate-300 mb-1">Average Order Value (AOV) *</label><input value={aov} onChange={e => setAov(e.target.value)} placeholder="e.g., $150" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Purchase Frequency *</label><input value={frequency} onChange={e => setFrequency(e.target.value)} placeholder="e.g., 3 orders per year" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Customer Lifespan (years) *</label><input value={lifespan} onChange={e => setLifespan(e.target.value)} placeholder="e.g., 4 years" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Customer Acquisition Cost (CAC)</label><input value={cac} onChange={e => setCac(e.target.value)} placeholder="e.g., $200" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Margin per Customer</label><input value={margin} onChange={e => setMargin(e.target.value)} placeholder="e.g., 40%" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" /></div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all">{loading ? 'Generating...' : 'Generate CLV Analysis'}</button>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">Generated Analysis</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div> : <p className="text-slate-500 italic">Your CLV analysis will appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
