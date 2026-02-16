# LoadTesting

ASP.NET Core API with SQL Server + k6 load testing scripts (Docker-based) for smoke/simple/load/stress/spike/soak scenarios, with per-test HTML reports.

## What’s included
- `LoadTesting.Api`: .NET 9 Web API (Products CRUD, `/health`, Scalar UI at `/scalar`) with EF Core + SQL Server.
- `LoadTesting.Tests`: k6 scripts and Docker Compose runner; per-test HTML summaries under `LoadTesting.Tests/results`.
- Reports index: `LoadTesting.Tests/results/index.html` links to each generated report.

## Prerequisites
- .NET 9 SDK
- Docker Desktop (Windows/macOS) or Docker Engine
- SQL Server reachable locally (e.g., LocalDB/Express/Developer)

## Run the API locally (SQL Server)
```bash
cd LoadTesting.Api
dotnet restore
dotnet ef database update   # optional; DB is auto-migrated on first run
dotnet run --urls http://localhost:5000
```
Defaults to `ConnectionStrings:DefaultConnection` in `LoadTesting.Api/appsettings.json`. Override via env if needed, e.g.:
```bash
# LocalDB example
export ASPNETCORE_ConnectionStrings__DefaultConnection="Server=(localdb)\\MSSQLLocalDB;Database=LoadTestingDb;Trusted_Connection=True;TrustServerCertificate=True"
```

## Run k6 tests via Docker (API on host)
Open another terminal:
```bash
cd LoadTesting.Tests
```
The container reaches your host API via `host.docker.internal` (Docker Desktop). Examples:
```bash
# PowerShell
docker compose run --rm -e BASE_URL="http://host.docker.internal:5000" k6 run /scripts/smoke_test.js
docker compose run --rm k6 run /scripts/simple_test.js
docker compose run --rm k6 run /scripts/load_test.js
docker compose run --rm k6 run /scripts/stress_test.js
docker compose run --rm k6 run /scripts/spike_test.js
docker compose run --rm k6 run /scripts/soak_test.js
```
Swap the script name as needed. If `host.docker.internal` is unavailable (some Linux setups), use your host IP (often `http://172.17.0.1:5000`).

## Reports
- Each run writes an HTML summary to `LoadTesting.Tests/results/<script>.html`.
- Open `LoadTesting.Tests/results/index.html` for a menu of all reports.
- Optional CSV/JSON outputs: add `-e K6_OUT=csv=/results/metrics.csv` or `-e K6_SUMMARY_EXPORT="/results/summary.json"` to the `docker compose run` command.

## API docs
- Scalar UI: `http://localhost:5000/scalar` (adjust port if you change `--urls`).
