# poke-cards-api-hexagonal

Mismo proyecto que `poke-cards-api`, pero implementado siguiendo **Clean Architecture + Arquitectura Hexagonal (Ports & Adapters)** en TypeScript.

## Estructura de carpetas

```text
src/
├── domain/                                   # 🟢 DOMINIO (0 dependencias externas)
│   ├── entities/                             # Entidades de negocio con comportamiento
│   │   ├── pokemon-card.entity.ts
│   │   └── battle-result.entity.ts
│   ├── value-objects/                        # Tipos/Enums del dominio
│   │   ├── ability.vo.ts
│   │   ├── attack.vo.ts
│   │   ├── pokemon-type.vo.ts
│   │   └── rarity.vo.ts
│   ├── errors/                               # Errores semánticos del dominio (sin códigos HTTP)
│   │   ├── domain.error.ts
│   │   ├── card-not-found.error.ts
│   │   ├── attack-not-found.error.ts
│   │   ├── invalid-pagination.error.ts
│   │   └── authentication.error.ts
│   └── services/                             # Lógica de negocio pura entre entidades
│       └── battle.domain-service.ts
│
├── application/                              # 🔵 APLICACIÓN (Casos de uso + Puertos)
│   ├── dtos/                                 # Contratos de entrada/salida de casos de uso
│   │   ├── auth.dto.ts
│   │   ├── battle.dto.ts
│   │   ├── card-filter.dto.ts
│   │   ├── create-card.dto.ts
│   │   └── update-card.dto.ts
│   ├── ports/
│   │   ├── in/                               # Driving Ports (interfaces de casos de uso)
│   │   │   ├── auth.use-case.port.ts
│   │   │   └── card.use-case.port.ts
│   │   └── out/                              # Driven Ports (interfaces de infraestructura)
│   │       ├── card.repository.port.ts
│   │       └── token-service.port.ts
│   └── use-cases/                            # Un archivo = un caso de uso
│       ├── auth/
│       │   └── login.use-case.ts
│       └── cards/
│           ├── list-cards.use-case.ts
│           ├── list-card-names.use-case.ts
│           ├── get-card-by-id.use-case.ts
│           ├── create-card.use-case.ts
│           ├── update-card.use-case.ts
│           ├── delete-card.use-case.ts
│           ├── battle-cards.use-case.ts
│           ├── get-card-weaknesses.use-case.ts
│           └── get-card-resistances.use-case.ts
│
├── infrastructure/                           # 🟠 INFRAESTRUCTURA (Adaptadores & Frameworks)
│   ├── config/
│   │   └── env.ts                            # Configuración centralizada de entorno
│   ├── adapters/
│   │   ├── in/                               # Primary / Driving Adapters (quien llama a la app)
│   │   │   └── http/
│   │   │       ├── controllers/              # Traducen HTTP <-> Casos de uso
│   │   │       ├── docs/                     # Swagger / OpenAPI
│   │   │       ├── mappers/                  # Mapeo JSON snake_case <-> DTOs/Entidades
│   │   │       ├── middlewares/              # Auth, Zod validation, Error Handler HTTP
│   │   │       ├── routes/                   # Routers de Express
│   │   │       ├── schemas/                  # Schemas Zod (validación de borde HTTP)
│   │   │       ├── types/                    # Augmentación de Express Request
│   │   │       └── express.app.ts            # Factory de la app Express
│   │   └── out/                              # Secondary / Driven Adapters (a quien llama la app)
│   │       ├── persistence/
│   │       │   └── postgres/
│   │       │       ├── connection.ts
│   │       │       ├── init.sql
│   │       │       ├── card.persistence-mapper.ts
│   │       │       └── postgres-card.repository.ts
│   │       └── security/
│   │           └── jwt-token.service.ts
│   └── di/
│       └── container.ts                      # Composition Root (inyección de dependencias)
│
└── main.ts                                   # Entry point
```

## Comparativa con `poke-cards-api` (MVC clásico)

| Responsabilidad | `poke-cards-api` (Original) | `poke-cards-api-hexagonal` (Clean / Hexagonal) |
| --- | --- | --- |
| Lógica de batalla | Mezclada en `src/model/cards.model.ts` junto a queries SQL | Aislada en `src/domain/services/battle.domain-service.ts` (100% pura y testeable) |
| Acceso a PostgreSQL | Importación directa de `connection` en `cards.model.ts` | Interfaz `CardRepositoryPort` en `application/ports/out/` + implementación `PostgresCardRepository` en `adapters/out/` |
| Autenticación JWT | `jsonwebtoken` directo en controllers y middlewares | Interfaz `TokenServicePort` + adaptador `JwtTokenService` |
| Validación HTTP (Zod) | `src/schemas/` global | En el borde HTTP: `infrastructure/adapters/in/http/schemas/` |
| Manejo de errores | `res.status(404)` repartido en controllers | Errores de dominio (`CardNotFoundError`, `AttackNotFoundError`, etc.) traducidos a HTTP en `error-handler.middleware.ts` |
| Cableado de dependencias | Imports estáticos acoplados | Composition Root explícito en `src/infrastructure/di/container.ts` |

## Cómo correrlo

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar variables de entorno:
   ```bash
   cp example.env .env
   ```
3. Levantar PostgreSQL con Docker:
   ```bash
   docker-compose up -d
   ```
4. Compilar y ejecutar:
   ```bash
   npm run build && npm run start
   ```
   O en modo desarrollo:
   ```bash
   npm run dev
   ```
5. Documentación Swagger:
   `http://localhost:4000/api/v1/cards/docs/`
