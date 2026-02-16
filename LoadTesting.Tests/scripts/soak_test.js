/*
  Soak test profile
  - Goal: Validate stability and resource leaks over prolonged moderate load.
  - Pattern: Constant VUs for an extended duration (minutes to hours).
  - What to look for: Gradual latency creep, memory/handle leaks, connection pool exhaustion.
  - Typical use: Overnight/long-running reliability checks.
*/
import { fullCrudFlow } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<900'],
    checks: ['rate>0.95'],
  },
  scenarios: {
    soak: {
      executor: 'constant-vus',
      vus: 25,
      duration: '15m',
      gracefulStop: '30s',
    },
  },
};

export default function () {
  fullCrudFlow();
}

export const handleSummary = createSummary('soak_test');
