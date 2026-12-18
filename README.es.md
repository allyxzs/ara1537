<p align="center"><img src="assets/demo.gif" alt="ARA 1537 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1537 logo" width="120"></p>

# ARA 1537 — Planificador de Reclamación de Seguro

**Un escudo-carpeta de siniestro: lista de pruebas, plazo de presentación y diferencia entre reclamado y aprobado — privado y sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1537/actions/workflows/ci.yml/badge.svg)

## Qué hace

Un escudo-carpeta de siniestro: lista de pruebas, plazo de presentación y diferencia entre reclamado y aprobado — privado y sin conexión.

- Pruebas completas as the hero number, key metrics, detail rows and next steps
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interfaz

![ARA 1537](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1537 demo
./bin/ara1537 analyze exemplo/input.json
./bin/ara1537 grafico assets/grafico.svg
./bin/ara1537 serve   # http://127.0.0.1:15370
make check
```

## Demo determinista

```text
ARA 1537 — Insurance Claim Planner (demo, 2026-12-18)
headline 50% · status in_progress
- Required evidence: 2/4
- All evidence: 3/6
- Filing deadline: 2026-12-28
- Days left: 10
- Claimed: 18400.00
- Approved: 12900.00
- Gap: 5500.00 (70% covered)
  * Repair estimates (2) — required evidence [missing]
  * Medical receipts — required evidence [missing]
  * Police / incident report — required evidence [done]
  * Photos of the damage — required evidence [done]
  * Witness contacts — optional evidence [done]
  * Tow invoice — optional evidence [pending]
actions: gather_missing, file_before_deadline, keep_copies, ask_written, appeal_gap
```

## Ejemplo de entrada

Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Mira [`exemplo/`](exemplo/).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1537","porta":15370}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | Analiza el JSON de entrada (mismo formato que `exemplo/input.json`) |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Límites honestos: organizador local de planificación. No contacta a tu aseguradora, no interpreta tu póliza y no sustituye a corredor, abogado ni organismo de consumo; cobertura, plazos e importes los definen la póliza y la aseguradora/regulador.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
