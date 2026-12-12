'use client';

import { useReportWebVitals } from 'next/web-vitals';
import { useEffect } from 'react';

// Local signals only. Never include the DOM target, URL, query, form data or visitor IDs.
function report(name: string, value: number) {
  window.dispatchEvent(new CustomEvent('galaxia:metric', { detail: { name, value } }));
}

const vitals: Parameters<typeof useReportWebVitals>[0] = ({ name, value }) => {
  if (['LCP', 'INP', 'CLS'].includes(name)) report(name, value);
};

export function SiteMetrics() {
  useReportWebVitals(vitals);
  useEffect(() => {
    function action(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest('a');
      if (!link) return;
      if (link.hash === '#contato') report('contact', 1);
      if (link.hash === '#lista-de-espera') report('waitlist', 1);
      if (link.hash === '#diario' && new URLSearchParams(link.search).get('tipo') === 'palestra') report('talks', 1);
      if (link.closest('#livro')) report('book', 1);
    }
    document.addEventListener('click', action, true);
    return () => document.removeEventListener('click', action, true);
  }, []);
  return null;
}
