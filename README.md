# trebol-front

Página de Trebol Roses para clientes (proyecto Angular `trebol-web`).

Landing page de Trébol. Angular 21 (standalone, zoneless, signals) + Tailwind CSS 4, con arquitectura hexagonal.

## Comandos

```bash
npm start          # ng serve → http://localhost:4200 (usa environment.development.ts)
npm run build      # build de producción → dist/trebol-web
npm test           # tests unitarios (Vitest)
```

## Arquitectura

Misma convención que `../backend`: cada módulo tiene `domain / application / infrastructure`, más `presentation` para la UI.

```
src/app/
├── core/config/              # configuración global (API_BASE_URL)
├── shared/
│   ├── domain/               # DomainError y piezas de dominio compartidas
│   └── ui/                   # header, footer (componentes genéricos)
└── modules/
    ├── landing/              # contenido de la página (hero, servicios)
    └── contact/              # formulario de contacto
        ├── domain/
        │   ├── models/       # entidades con sus reglas (ContactRequest)
        │   └── ports/        # contratos (clases abstractas = tokens DI)
        ├── application/
        │   └── use-cases/    # orquestan dominio + puertos (TS puro)
        ├── infrastructure/
        │   ├── adapters/     # implementaciones: HTTP, in-memory, estático…
        │   └── *.providers.ts# composition root: puerto → adaptador
        └── presentation/     # componentes y páginas Angular
```

### Regla de dependencias

```
presentation ──► application ──► domain ◄── infrastructure
```

- `domain` y `application` **no importan Angular, HttpClient ni RxJS**. Se testean con `new`.
- Los puertos son `abstract class` para servir como token de inyección.
- `presentation` solo habla con los casos de uso, nunca con adaptadores.
- Solo `infrastructure/*.providers.ts` sabe qué adaptador se usa. Los providers se registran a nivel de ruta en `app.routes.ts`.

### Cambiar de adaptador

`environment.useMocks` decide el adaptador de contacto:

| Entorno | `useMocks` | Adaptador |
|---|---|---|
| desarrollo | `true` | `InMemoryContactRepository` (no llama al backend) |
| producción | `false` | `HttpContactRepository` → `POST {apiUrl}/contact` |

El contenido de la landing viene de `StaticLandingContentRepository`. Para traerlo del backend, crea otro adaptador que extienda `LandingContentRepository` y cámbialo en `landing.providers.ts`; nada más cambia.

### Agregar un módulo nuevo

1. `modules/<nombre>/domain/{models,ports}`
2. `application/use-cases/<accion>.use-case.ts` (recibe puertos por constructor)
3. `infrastructure/adapters/` + `infrastructure/<nombre>.providers.ts`
4. `presentation/` y registrar `provide<Nombre>()` en la ruta.

Alias de import: `@core/*`, `@shared/*`, `@modules/*`.

## Convención de ids

Todo elemento del diseño lleva un `id` único con el formato `<componente>-<elemento>[-<item>]`:

- **Componente:** en su `host`, con el nombre del componente → `host: { id: 'best-sellers', class: 'block' }`.
- **Elementos fijos:** `best-sellers-title`, `best-sellers-prev`, `hero-primary-cta`…
- **Elementos repetidos (`@for`):** con el pipe `slug` sobre el nombre del ítem, nunca con `$index`, para que el id no cambie si se reordena la lista:
  ```html
  @let key = 'best-sellers-card-' + (product.name | slug);
  <li [id]="key"> <img [id]="key + '-image'"> <h3 [id]="key + '-title'">
  ```
- **Componentes que se usan varias veces** (p. ej. `app-logo`): el id lo pone quien los usa (`<app-logo id="header-logo">`) y sus hijos lo toman como prefijo (`header-logo-image`).

Los anchors del menú apuntan a los ids de los componentes: `#product-lines`, `#origin`, `#certifications`, `#how-to-buy`, `#closing`.
