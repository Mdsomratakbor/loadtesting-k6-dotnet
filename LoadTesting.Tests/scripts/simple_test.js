/*
  Simple test (quick load sanity)
  - Goal: Light load to validate end-to-end CRUD workflow with a few VUs.
  - Pattern: Short constant-duration run.
  - What to look for: Functional correctness and basic latency before running larger scenarios.
*/
import { fullCrudFlow } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<400'],
    checks: ['rate>0.95'],
  },
};

export default function () {
  fullCrudFlow();
}

export const handleSummary = createSummary('simple_test');
