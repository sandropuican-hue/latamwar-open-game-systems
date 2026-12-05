# LATAM WAR — Open Game Systems
**Educational game-backend examples by SoySandroPe / Ejemplos educativos de backend para videojuegos.**

[Español](#español) · [English](#english)

## Español
Este repositorio comparte demostraciones pequeñas e independientes inspiradas en problemas habituales del desarrollo de videojuegos: reclamar recompensas una sola vez, guardar progreso con control de versiones y acreditar movimientos de una cartera de forma idempotente.

El objetivo es aprender, experimentar y mejorar estos ejemplos en comunidad. **No contiene LATAM WAR, sus recursos comerciales, servidores, credenciales ni código privado.**

### Incluye
- `src/rewards.js`: evita reclamar dos veces la misma recompensa.
- `src/cloud-save.js`: rechaza escrituras basadas en una versión antigua.
- `src/wallet.js`: demuestra acreditaciones idempotentes mediante una referencia única.
- `test/`: pruebas automatizadas con Node.js.

### Ejecutar
Requiere Node.js 18 o superior. Ejecuta `npm test`. No necesita dependencias externas.

### Seguridad
Estos módulos son **demostraciones educativas en memoria**, no un backend listo para producción. En un juego real, verifica identidad en el servidor, usa transacciones de base de datos, aplica permisos en el servidor y confirma pagos mediante webhooks autenticados. Nunca confíes en el cliente para acreditar moneda virtual. Lee `docs/SECURITY.es.md`.

## English
This repository shares small, independent demonstrations inspired by common game-development problems: one-time reward claims, revision-checked cloud saves, and idempotent wallet credits.

The goal is to learn, experiment, and improve these examples as a community. **This repository does not contain LATAM WAR, commercial assets, servers, credentials, or private source code.**

### Includes
- `src/rewards.js`: prevents duplicate reward claims.
- `src/cloud-save.js`: rejects writes based on outdated revisions.
- `src/wallet.js`: demonstrates idempotent credits using a unique reference.
- `test/`: automated Node.js tests.

### Run
Requires Node.js 18 or newer. Run `npm test`. No external dependencies.

### Security
These are **educational in-memory demonstrations**, not a production-ready backend. Real games must verify identity server-side, use database transactions, enforce server-side permissions, and confirm payments through authenticated webhooks. Never trust the client to credit virtual currency. Read `docs/SECURITY.en.md`.
