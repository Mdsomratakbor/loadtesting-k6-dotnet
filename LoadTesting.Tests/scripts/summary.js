import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

// Factory to create per-test summaries; filename is written under /results
export function createSummary(filename) {
  const safeName = filename.replace(/[^a-zA-Z0-9_-]/g, '_') || 'summary';
  return (data) => ({
    [`/results/${safeName}.html`]: htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  });
}
