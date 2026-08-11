# L'Essence Frontend

Frontend de una tienda de perfumes desarrollado con React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui y GSAP.

## Funcionalidades

- Catálogo público conectado a productos, inventario, marcas y categorías de la API.
- Filtros de categorías generados desde `GET /categorias/`.
- Imágenes PNG locales para los perfumes del catálogo.
- Carrito persistente en `localStorage` con validación de stock.
- Login JWT con expiración de cinco minutos.
- Checkout que crea cliente y pedido real.
- Historial de pedidos por correo autenticado y detalle expandible por pedido.
- Logout mediante popover de confirmación.

## Arquitectura

```text
src/
├── app/        # Orquestación de vistas
├── pages/      # Shop, Login, Checkout y Orders
├── modules/    # Catálogo, carrito, layout y feedback
├── hooks/      # Estados y efectos reutilizables
├── services/   # HTTP, auth, catálogo, pedidos e imágenes
├── types/      # Tipos compartidos
├── utils/      # Formato de moneda
└── components/ # shadcn/ui
```

## Requisitos

- Node.js 20 o superior.
- Backend FastAPI disponible localmente o mediante una URL pública HTTPS.

## Desarrollo local

```bash
npm install
npm run dev
```

Vite sirve la aplicación normalmente en `http://localhost:5173`. Durante desarrollo, `/api/*` se redirige a `http://127.0.0.1:8000` mediante el proxy de Vite.

## Variables de entorno

Para desarrollo local no se requiere variable: se usa el proxy `/api`.

Para una API externa, cree `.env` a partir de `.env.example`:

```env
VITE_API_URL=https://<dominio-publico-de-la-api>
```

La API externa debe habilitar CORS para el dominio del frontend y permitir el header `Authorization`.

## Sesión JWT

El login recibe `access_token`, `expires_in` y datos de usuario. La sesión se guarda en `sessionStorage` con la hora de expiración y cada solicitud privada incluye:

```http
Authorization: Bearer <access_token>
```

El token expira a los cinco minutos. Al expirar localmente o recibir un `401`, el frontend limpia la sesión y vuelve al login.

## Despliegue en Vercel

| Configuración | Valor |
|---|---|
| Root Directory | `frontend` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Configure `VITE_API_URL` en Vercel con la URL HTTPS del backend desplegado en FastAPI Cloud. El proxy de `vite.config.ts` no se usa en producción.

## Verificación

```bash
npm run lint
npm run build
```
