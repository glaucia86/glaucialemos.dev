'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/i18n/config';
import { marsLabs } from '@/i18n/mars-labs';
import { approvals, budget, dish, review } from '@/lib/mars-labs';

type Props = { lang: Locale; kind: 'cost' | 'race' | 'review' };

function Controls({ lang, kind }: Props) {
  const t = marsLabs[lang];
  const [price, setPrice] = useState(2400);
  const [sale, setSale] = useState(3200);
  const [amount, setAmount] = useState(700000);
  const [lock, setLock] = useState(false);
  const [positive, setPositive] = useState(false);
  const [equal, setEqual] = useState(false);
  const [ran, setRan] = useState(false);
  const currency = new Intl.NumberFormat(lang, { style: 'currency', currency: 'BRL' });
  const money = (cents: number) => currency.format(cents / 100);
  const approved = (value: boolean) => value ? t.yes : t.no;

  function slider(label: string, value: number, change: (v: number) => void, min: number, max: number, step: number) {
    return <label>{label} · <b>{money(value)}</b>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={money(value)}
        onChange={e => { change(e.currentTarget.valueAsNumber); setRan(false); }} />
    </label>;
  }
  function toggle(label: string, value: boolean, change: (v: boolean) => void) {
    return <label><input type="checkbox" checked={value} onChange={e => { change(e.currentTarget.checked); setRan(false); }} />{label}</label>;
  }

  if (kind === 'cost') {
    const { cost, margin, contribution } = dish(price, sale);
    return <>
      <p>{t.dish}</p>
      {slider(t.price, price, setPrice, 1000, 8000, 100)}
      {slider(t.sale, sale, setSale, 1000, 6000, 100)}
      <output>
        {t.cost} · {money(cost)}<br />
        {t.result} · {money(contribution)}<br />
        {t.margin} · {new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 }).format(margin)}
      </output>
      <details>
        <summary>{t.request}</summary>
        <pre>{JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: {
          name: 'dish_margin', arguments: { kiloCents: price, saleCents: sale, grams: 250, otherCents: 800 },
        } }, null, 2)}</pre>
        <p>{t.requestNote}</p>
      </details>
    </>;
  }

  if (kind === 'race') {
    const result = approvals(amount, lock);
    return <>
      {slider(t.amount, amount, setAmount, 100000, budget, 50000)}
      {toggle(t.lock, lock, setLock)}
      <button type="button" onClick={() => setRan(true)}>{t.run}</button>
      <output>{ran && <>
        A · {t.read} {money(budget)} · {approved(result.first)}<br />
        B · {t.read} {money(result.secondRead)} · {approved(result.second)}<br />
        {t.balance} · {money(result.balance)}<br />
        {lock ? t.safe : result.balance < 0 ? t.race : t.enough}
      </>}</output>
    </>;
  }

  const cases = review(positive, equal);
  return <>
    <p>{t.spec}</p>
    <pre>return {positive && 'amount > 0 && '}amount {equal ? '<=' : '<'} balance</pre>
    {toggle(t.positive, positive, setPositive)}
    {toggle(t.equal, equal, setEqual)}
    <button type="button" onClick={() => setRan(true)}>{t.test}</button>
    <output>{ran && <>
      {cases.filter(c => c.pass).length}/{cases.length}<br />
      {cases.map(c => <span key={c.amount}>
        {c.pass ? '✓' : '×'} {money(c.amount)} · {approved(c.approved)}
        {!c.pass && ` (${t.expected} · ${approved(c.expected)})`}<br />
      </span>)}
    </>}</output>
  </>;
}

export function MarsLab({ lang, kind }: Props) {
  const [ready, setReady] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  const t = marsLabs[lang];
  return <fieldset className="mars-lab" data-lab={kind}>
    <legend>{t.local} · {kind === 'cost' ? 'MCP' : kind === 'race' ? 'SQL' : 'TypeScript'}</legend>
    <Controls key={revision} lang={lang} kind={kind} />
    <button type="button" className="mars-lab__reset" onClick={() => setRevision(n => n + 1)}>↺ {t.reset}</button>
  </fieldset>;
}
