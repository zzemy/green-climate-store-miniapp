# Green Climate Store Miniapp

A public-interest ecommerce miniapp focused on green consumption, climate action, and nonprofit collaboration. Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **shadcn/ui**, and an optional **Tauri 2** desktop shell.

[中文文档](./README_zh.md)

## Project Positioning

This project is intended to serve as a foundation for:

- low-carbon lifestyle merchandise
- climate-action themed cultural products
- nonprofit co-branded campaigns
- impact visualization such as carbon reduction, donations, and participation

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Jest + Testing Library
- Tauri 2

## Quick Start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js dev server |
| `pnpm build` | Build the web app and export static files |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run Jest tests |
| `pnpm test:ci` | Run tests in CI-friendly serial mode |
| `pnpm test:coverage` | Generate coverage reports |
| `pnpm tauri:dev` | Start Tauri desktop development |
| `pnpm tauri:build` | Build the desktop app |

## Project Structure

```text
app/                Next.js App Router pages and global styles
components/ui/      Reusable shadcn-style UI components
lib/                Shared utilities
public/             Static assets
src-tauri/          Tauri desktop wrapper
```

## Environment Variables

Use `.env.local` for local configuration:

```env
NEXT_PUBLIC_APP_NAME=Green Climate Store
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

Only `NEXT_PUBLIC_*` variables are exposed to the client.

## Current Initialization Status

- [x] Next.js 16 + React 19 project scaffold
- [x] Tailwind CSS v4 and shadcn/ui base setup
- [x] Green public-interest storefront landing page
- [x] Jest unit test setup
- [x] Tauri desktop shell scaffold
- [ ] Business modules: product list, cart, checkout, donation, user center
- [ ] Data layer and backend API integration
- [ ] Real公益/减碳 impact dashboard

## Notes

- `next.config.ts` uses static export to support Tauri production builds.
- `src-tauri/tauri.conf.json` points to the exported frontend in `out/`.
- Keep secrets in `.env.local`; do not commit `.env*`.
      "fullscreen": false                  // Start fullscreen
    }]
  }
}
```

### Path Aliases

Configured in `components.json` and `tsconfig.json`:

```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

Available aliases:

- `@/components` → `components/`
- `@/lib` → `lib/`
- `@/ui` → `components/ui/`
- `@/hooks` → `hooks/`
- `@/utils` → `lib/utils.ts`

### Tailwind CSS Configuration

The project uses Tailwind CSS v4 with:

- CSS variables for theming (defined in `app/globals.css`)
- Dark mode support via `class` strategy
- Custom color palette using CSS variables
- shadcn/ui styling system

## Building for Production

### Build Web Application

```bash
# Build static export
pnpm build

# Output directory: out/
# Deploy the out/ directory to any static hosting service
```

The build creates a static export in the `out/` directory, optimized for production.

### Build Desktop Application

```bash
# Build for current platform
pnpm tauri build

# Output locations:
# - Windows: src-tauri/target/release/bundle/msi/
# - macOS: src-tauri/target/release/bundle/dmg/
# - Linux: src-tauri/target/release/bundle/appimage/
```

Build options:

```bash
# Build for specific target
pnpm tauri build --target x86_64-pc-windows-msvc

# Build with debug symbols
pnpm tauri build --debug

# Build without bundling
pnpm tauri build --bundles none
```

## Deployment

### Web Deployment

#### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project on [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js and deploys

#### Netlify

```bash
# Build command
pnpm build

# Publish directory
out
```

#### Static Hosting (Nginx, Apache, etc.)

1. Build the project: `pnpm build`
2. Upload the `out/` directory to your server
3. Configure server to serve static files

### Desktop Deployment

#### Windows

- Distribute the `.msi` installer from `src-tauri/target/release/bundle/msi/`
- Users run the installer to install the application

#### macOS

- Distribute the `.dmg` file from `src-tauri/target/release/bundle/dmg/`
- Users drag the app to Applications folder
- **Note**: For distribution outside the App Store, you need to sign the app with an Apple Developer certificate

#### Linux

- Distribute the `.AppImage` from `src-tauri/target/release/bundle/appimage/`
- Users make it executable and run: `chmod +x app.AppImage && ./app.AppImage`
- Alternative formats: `.deb` (Debian/Ubuntu), `.rpm` (Fedora/RHEL)

#### Code Signing (Recommended for Production)

- **Windows**: Use a code signing certificate
- **macOS**: Requires Apple Developer account and certificate
- **Linux**: Optional, but recommended for distribution

See [Tauri Distribution Guide](https://tauri.app/v1/guides/distribution/) for detailed instructions.

## Development Workflow

### Typical Development Cycle

1. **Start development server**

   ```bash
   pnpm dev  # For web development
   # or
   pnpm tauri dev  # For desktop development
   ```

2. **Make changes**
   - Edit files in `app/`, `components/`, or `lib/`
   - Changes auto-reload in the browser/desktop app

3. **Add new components**

   ```bash
   pnpm dlx shadcn@latest add [component-name]
   ```

4. **Lint your code**

   ```bash
   pnpm lint
   ```

5. **Build and test**

   ```bash
   pnpm build  # Test web build
   pnpm tauri build  # Test desktop build
   ```

### Best Practices

- **Code Style**: Follow ESLint rules (`pnpm lint`)
- **Commits**: Use conventional commits (feat:, fix:, docs:, etc.)
- **Components**: Keep components small and reusable
- **State**: Use Zustand for global state, React hooks for local state
- **Styling**: Use Tailwind utility classes, avoid custom CSS when possible
- **Types**: Leverage TypeScript for type safety

## Troubleshooting

### Common Issues

**Port 3000 already in use**

```bash
# Kill the process using port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

**Tauri build fails**

```bash
# Check Tauri environment
pnpm tauri info

# Update Rust
rustup update

# Clean build cache
cd src-tauri
cargo clean
```

**Module not found errors**

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## Learn More

### Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Next.js GitHub](https://github.com/vercel/next.js) - Next.js repository

### Tauri Resources

- [Tauri Documentation](https://tauri.app/) - Official Tauri documentation
- [Tauri API Reference](https://tauri.app/v1/api/js/) - JavaScript API reference
- [Tauri GitHub](https://github.com/tauri-apps/tauri) - Tauri repository

### UI & Styling

- [shadcn/ui](https://ui.shadcn.com/) - Component library documentation
- [Tailwind CSS](https://tailwindcss.com/docs) - Tailwind CSS documentation
- [Radix UI](https://www.radix-ui.com/) - Radix UI primitives

### State Management

- [Zustand](https://zustand-demo.pmnd.rs/) - Zustand documentation

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

- Check the [Troubleshooting](#troubleshooting) section
- Review [Next.js Documentation](https://nextjs.org/docs)
- Review [Tauri Documentation](https://tauri.app/)
- Open an issue on GitHub
