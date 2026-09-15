# Drift Telemetry

Interactive **F1 / MoTeC Pit Wall** motorsport telemetry analyzer with speed, throttle, brake traces, sector deltas, and G-G friction circle.

**Live Demo:** https://berrring.github.io/drift-telemetry/

## Backend (`backend/`) — Java 21 + Spring Boot 3
- `GET /api/health`
- `GET /api/tracks`
- `POST /api/telemetry/analyze` — peak lateral G, average speed, and braking-zone detection

```bash
cd backend && mvn test && mvn spring-boot:run
```
