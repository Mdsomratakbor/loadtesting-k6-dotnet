# LoadTesting.Tests

This project hosts k6 load testing scripts for the `LoadTesting.Api` service.

## Prerequisites
- .NET 9 SDK
- Docker Desktop or Docker Engine (for the official `grafana/k6` image)

## Run the API locally (SQL Server)
```bash
cd ../LoadTesting.Api
dotnet restore
dotnet ef database update   # optional: DB is also created/migrated automatically on first run
dotnet run --urls http://localhost:5000
```
The API targets SQL Server. By default it reads `ConnectionStrings:DefaultConnection` from `LoadTesting.Api/appsettings.json`. Base URL (for tests/docs): `http://localhost:5000` (or the URL you pass to `--urls`). Override the DB via environment variable if needed:
```bash
# Example override (LocalDB)
export ASPNETCORE_ConnectionStrings__DefaultConnection="Server=(localdb)\\MSSQLLocalDB;Database=LoadTestingDb;Trusted_Connection=True;TrustServerCertificate=True"
```
Database schema and seed data are applied automatically on first run.

## Running k6 via Docker (API on localhost)
Open a second terminal:
```bash
cd ../LoadTesting.Tests
```
Your API stays on the host; the k6 container reaches it via `host.docker.internal` (Docker Desktop). Set `BASE_URL` per run:
```bash
# Windows PowerShell
docker compose run --rm -e BASE_URL="http://host.docker.internal:5000" k6 run /scripts/smoke_test.js

# Windows cmd
docker compose run --rm -e BASE_URL=http://host.docker.internal:5000 k6 run /scripts/smoke_test.js

# Linux/macOS (Docker Desktop)
docker compose run --rm -e BASE_URL=http://host.docker.internal:5000 k6 run /scripts/smoke_test.js
```
Swap `smoke_test.js` with `simple_test.js`, `load_test.js`, `stress_test.js`, `spike_test.js`, or `soak_test.js` as needed. If `host.docker.internal` is unavailable (some Linux setups), use your host IP (often `http://172.17.0.1:5000`).

Notes:
- On Linux, `extra_hosts` in `docker-compose.yml` maps `host.docker.internal` automatically; otherwise set `BASE_URL=http://172.17.0.1:5000` or your host IP.
- k6 output files can be written under the mounted `./results` directory if you set `-e K6_OUT=csv=/results/metrics.csv`.
- Make sure the API is running before executing any k6 script.
- API docs (Scalar UI): `http://localhost:5000/scalar` (adjust if you change the port).
