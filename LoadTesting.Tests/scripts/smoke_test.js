/*
  Smoke test
  - Goal: Fast validation that the API is up and core CRUD works before heavier runs.
  - Pattern: 1 VU, a handful of iterations hitting health, create, delete.
  - What to look for: Basic availability (200/201/204 responses) and quick latency sanity (<300ms p95).
*/
import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, createProduct, deleteProduct } from './helpers.js';
import { createSummary } from './summary.js';

export const options = {
  vus: 1,
  iterations: 3,
  thresholds: {
    http_req_duration: ['p(95)<300'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const health = http.get(`${BASE_URL}/health`);
  check(health, { 'health ok': (r) => r.status === 200 });
  sleep(0.2);

  const created = createProduct();
  const id = created.json('id');
  sleep(0.2);

  deleteProduct(id);
}

export const handleSummary = createSummary('smoke_test');
