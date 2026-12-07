# How to Run This Project

Follow these steps to set up and run the Infyzen Technologies website locally.

## Prerequisites

- **Node.js:** v20 or later recommended (required by Next.js 16 / React 19)
- **pnpm:** v12.3.4 (declared in `package.json` via `packageManager`)
  - Enable via Corepack if not installed:
    ```bash
    corepack enable
    ```
  - Or install globally with npm:
    ```bash
    npm install -g pnpm
    ```

## 1. Clone the Repository

```bash
git clone https://github.com/dharaneesh-r-l/Infyzen-redesigned.git
cd Infyzen-redesigned
```

## 2. Install Dependencies

Using `pnpm` (recommended):

```bash
pnpm install
```

*(Alternatively, `npm install` also works since `package-lock.json` is present.)*

## 3. Run the Development Server

```bash
pnpm install
```

Once started, open [http://localhost:3000](http://localhost:3000) in your browser.

## 4. Build and Run for Production

Create an optimized production build:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

The production app will be served at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js development server (`next dev`) |
| `pnpm build` | Builds the application for production (`next build`) |
| `pnpm start` | Starts the production Next.js server (`next start`) |

## Notes

- **3D Scenes:** Interactive 3D components in `components/three/` use WebGL (`@react-three/fiber` and `three`) and include a WebGL support check (`useWebGLSupport.ts`).
- **Environment Variables:** No `.env` file is required to run the app locally.
- **Image Optimization:** `next.config.mjs` sets `images.unoptimized: true` and configures standard security headers for all routes.
