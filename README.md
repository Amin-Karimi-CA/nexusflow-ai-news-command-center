# Nexusflow News Engine

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Amin-Karimi-CA/nexusflow-ai-news-command-center)

A modern full-stack news engine application built with React, Tailwind CSS, and Shadcn/UI, powered by Cloudflare Workers for the backend API and Cloudflare Pages for the frontend. Features a responsive design, dark/light theme support, integrated sidebar layout, and extensible API routes via Hono.

## ✨ Key Features

- **Modern UI**: Built with Tailwind CSS, Shadcn/UI components, and custom animations/glassmorphism effects.
- **Full-Stack Ready**: React frontend with Vite bundling + Hono backend running on Cloudflare Workers.
- **Theme Support**: Automatic dark/light mode with persistence.
- **Type-Safe**: Full TypeScript support with proper typing for Workers bindings.
- **Error Handling**: Comprehensive client/server error reporting and boundaries.
- **Developer Experience**: Hot reload, linting, type generation, and one-command deployment.
- **Extensible**: Easy-to-extend API routes in `worker/userRoutes.ts` and modular page structure.
- **Responsive**: Mobile-first design with sidebar collapse and hooks for mobile detection.
- **State Management**: TanStack Query for data fetching, Zustand/Immer support ready.
- **Performance**: Optimized with Vite, Tailwind, and Cloudflare's global edge network.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS 3, Shadcn/UI, Lucide Icons, Framer Motion, React Router, TanStack Query, Sonner (Toasts)
- **Backend**: Hono, Cloudflare Workers, Workers KV/DO ready
- **UI/UX**: Glassmorphism, Gradients, Animations, Dark/Light themes
- **Tools**: Bun (package manager), Wrangler (CLI), ESLint, Prettier
- **Libraries**: Zod (validation), React Hook Form, Date-fns, Recharts, Embla Carousel

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed (≥1.0)
- [Cloudflare CLI (Wrangler)](https://developers.cloudflare.com/workers/wrangler/install-and-update/) logged in: `wrangler login`
- Cloudflare account with Pages/Workers enabled

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Generate Worker types (if needed):
   ```bash
   bun run cf-typegen
   ```

### Development

- Start the development server (frontend + worker proxy):
  ```bash
  bun dev
  ```
  Opens at `http://localhost:3000` (or `$PORT`).

- Lint the codebase:
  ```bash
  bun lint
  ```

### Build for Production

```bash
bun build
```

Preview the production build:
```bash
bun preview
```

## 📱 Usage

### Frontend Development

- Replace `src/pages/HomePage.tsx` with your main app content.
- Use `AppLayout` from `src/components/layout/AppLayout.tsx` for sidebar layouts.
- Add routes in `src/main.tsx` via `createBrowserRouter`.
- Components: Full Shadcn/UI suite available in `src/components/ui/*`.
- Hooks: `useTheme`, `useMobile` ready to use.
- Error reporting auto-configured via `errorReporter.ts`.

### Backend API Development

- Add custom API routes in `worker/userRoutes.ts` (e.g., `app.get('/api/news', ...)`).
- Worker auto-loads routes dynamically.
- Test APIs at `/api/*` endpoints.
- CORS pre-configured for all methods.

Example API route in `worker/userRoutes.ts`:
```typescript
app.get('/api/news', async (c) => {
  return c.json({ news: ['item1', 'item2'] });
});
```

## ☁️ Deployment

Deploy to Cloudflare Pages + Workers with one command:

```bash
bun deploy
```

This builds the frontend assets and deploys the Worker via Wrangler.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Amin-Karimi-CA/nexusflow-ai-news-command-center)

### Manual Deployment Steps

1. **Pages (Frontend)**: Bind Assets in Wrangler config (`wrangler.jsonc`).
2. **Workers (Backend)**: `wrangler deploy` (auto-handled by `bun deploy`).
3. Custom domain: Update via Cloudflare Dashboard.
4. Environment variables: Set via `wrangler secret put` or Dashboard.

Production assets served from `/assets/*` with SPA fallback.

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Start dev server |
| `bun build` | Build for production |
| `bun lint` | Run ESLint |
| `bun preview` | Preview production build |
| `bun deploy` | Build + deploy to Cloudflare |
| `bun cf-typegen` | Generate Worker types |

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) (or add your own).

## 🙌 Support

Built with ❤️ for Cloudflare Workers. Questions? [Cloudflare Developers Discord](https://discord.gg/cloudflaredev).