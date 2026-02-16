/*
  Load test profile
  - Goal: Validate steady-state performance at expected peak traffic with headroom.
  - Pattern: Gradual ramp to typical load, hold, then ramp down.
  - What to look for: Stable latency (p95 < 450ms), low error rate, consistent throughput.
  - Typical use: Baseline after releases; run before stress/spike to establish normal behavior.
*/
import { fullCrudFlow, requestDuration } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<450', 'p(99)<800'],
    checks: ['rate>0.95'],
    request_duration: ['p(95)<450'],
  },
  scenarios: {
    load: {
      executor: 'ramping-arrival-rate',
      startRate: 10,
      timeUnit: '1s',
      preAllocatedVUs: 50,
      maxVUs: 150,
      stages: [
        { target: 30, duration: '2m' },
        { target: 60, duration: '5m' },
        { target: 20, duration: '2m' },
      ],
    },
  },
};

export default function () {
  fullCrudFlow();
}

export const handleSummary = createSummary('load_test');
