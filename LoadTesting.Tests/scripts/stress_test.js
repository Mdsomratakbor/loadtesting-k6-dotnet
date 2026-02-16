/*
  Stress test profile
  - Goal: Push beyond expected capacity to find system breaking points and recovery behavior.
  - Pattern: Aggressive ramp to very high arrival rate, sustain, then step down.
  - What to look for: When errors/latency spike, how graceful degradation happens, and how fast recovery is.
  - Typical use: Capacity planning and verifying autoscaling/alerts fire correctly.
*/
import { fullCrudFlow } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<750', 'p(99)<1200'],
    checks: ['rate>0.90'],
  },
  scenarios: {
    stress: {
      executor: 'ramping-arrival-rate',
      startRate: 20,
      timeUnit: '1s',
      preAllocatedVUs: 80,
      maxVUs: 300,
      stages: [
        { target: 80, duration: '1m' },
        { target: 150, duration: '2m' },
        { target: 250, duration: '3m' },
        { target: 50, duration: '2m' },
      ],
    },
  },
};

export default function () {
  fullCrudFlow();
}

export const handleSummary = createSummary('stress_test');
