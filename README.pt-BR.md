<p align="center"><img src="assets/demo.gif" alt="ARA 1537 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1537 logo" width="120"></p>

# ARA 1537 — Planejador de Sinistro de Seguro

**Um escudo-pasta de sinistro: checklist de provas, prazo de abertura e diferença entre pedido e aprovado — privado e offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1537/actions/workflows/ci.yml/badge.svg)

## O que faz

Um escudo-pasta de sinistro: checklist de provas, prazo de abertura e diferença entre pedido e aprovado — privado e offline.

- Provas completas as the hero number, key metrics, detail rows and next steps
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interface

![ARA 1537](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1537 demo
./bin/ara1537 analyze exemplo/input.json
./bin/ara1537 grafico assets/grafico.svg
./bin/ara1537 serve   # http://127.0.0.1:15370
make check
```

## Demo determinística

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

## Exemplo de entrada

Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Veja [`exemplo/`](exemplo/).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1537","porta":15370}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | Analisa o JSON de entrada (mesmo formato de `exemplo/input.json`) |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Limites honestos: organizador local de planejamento. Não contata sua seguradora, não interpreta sua apólice e não substitui corretor, advogado ou órgão de defesa do consumidor; cobertura, prazos e valores são definidos pela apólice e pela seguradora/regulador.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
