> 📡 **free trading signals — daily picks** · [open →](https://194-242-56-10.sslip.io/m/gh)

# CS2Trade

A tool that analyzes your CS2 (Counter-Strike 2) inventory and recommends, item by item, whether to keep, sell, or use a trade-up contract, in order to grow the total value of your inventory. The calculation (expected trade-up gain, valuation) is fully deterministic — no AI is needed for basic use.

## Status

Calculation engine, Steam import (public and OpenID), recommendations, exclusions, portfolio history, premium tiering, and investor AI are functional and tested. Minimal Next.js UI wired up (`apps/web`). See `apps/api/engine/` for the calculation core (deterministic).

**Known limitation**: Steam never exposes an item's exact float through its public APIs (inventory or OpenID) without an inspect link + Game Coordinator connection, which is out of scope for V1. The engine therefore works with an approximated float (midpoint of the wear range), always flagged via `float_is_estimated: true` in responses.

**What the tool does not do**: it never recommends opening, holding, or buying a case (crate) as an investment strategy. It only values skins already identified in your inventory, never the potential contents of a closed case. No automatic trade execution, no guaranteed results: every recommendation is a calculation based on current market prices, not a promise.

## Structure

- `apps/web`: Next.js, presentation only.
- `apps/api`: FastAPI (Python). `engine/` is the calculation core, with no AI dependency. `llm/` is an optional, isolated module (premium tier) — it never modifies a calculation, it only summarizes the results from `engine/` in natural language.
- `infra/docker-compose.yml`: postgres, redis, api, web.

## Running locally

```
cp .env.example .env
# renseigner STEAM_API_KEY (gratuit, https://steamcommunity.com/dev/apikey)
docker compose -f infra/docker-compose.yml up
python -m db.init_db   # cree le schema (users, excluded_items, inventory_snapshots)
```

The API exposes its interactive docs at `/docs`.

## Inventory import

Two modes, neither of which requires you to share your Steam password:

1. **Steam login (OpenID)**, `GET /auth/steam/login`: automatic sync (`GET /inventory/me/recommendations`); you can exclude items via `POST /me/excluded-items` that the tool should never touch.
2. **Manual import via SteamID/profile URL**, `GET /inventory/recommendations?identifier=...`: a one-off read of the public inventory, no login and no stored token. If your profile is private, a manual form is available as a fallback.

## Portfolio value history

`python -m scripts.daily_sync` recalculates the total inventory value for each linked user and appends it to `inventory_snapshots`. No built-in scheduler in V1: wire it to a cron job on the self-hoster's side.

## Investor AI (premium)

`POST /me/investor-advice` summarizes in natural language the recommendations already calculated by `engine/` (never the other way around: see `llm/investor.py`). Requires an account on the `premium` tier and an LLM key. No public route to upgrade to premium yourself until billing is wired up: `python -m scripts.set_tier <steamid64> premium` is the only lever, reserved for the self-host operator.

Two providers, selected via `LLM_PROVIDER`:
- `anthropic` (default): `ANTHROPIC_API_KEY`, model `claude-opus-5`.
- `groq`: `GROQ_API_KEY` (free, console.groq.com/keys), model `openai/gpt-oss-120b`.
`LLM_MODEL` surcharge le modèle par défaut du fournisseur actif.

## Licence

MIT, voir `LICENSE`.


---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
