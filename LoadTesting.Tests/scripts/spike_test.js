/*
  Spike test profile
  - Goal: Observe resilience to sudden surges (traffic burst) and rapid drops.
  - Pattern: Jump from zero to high VUs in seconds, short hold, quick ramp down.
  - What to look for: Connection errors, cold-start effects, queue backlogs, and recovery time.
  - Typical use: Promo/launch events or flash-sale style loads.
*/
import { fullCrudFlow } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<600', 'p(99)<1200'],
    checks: ['rate>0.90'],
  },
  scenarios: {
    spike: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { target: 100, duration: '10s' }, // sudden spike
        { target: 100, duration: '30s' },
        { target: 10, duration: '30s' },
      ],
      gracefulRampDown: '5s',
    },
  },
};

export default function () {
  fullCrudFlow();
}

export const handleSummary = createSummary('spike_test');
