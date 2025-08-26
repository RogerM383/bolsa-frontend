# Bolsa Frontend

React + Vite + TypeScript frontend application with modern UI components and API integration.

## Features

- **React 18** - Latest React framework
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form + Zod** - Form handling and validation
- **Axios** - HTTP client for API communication

## Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

## Quick Start

### 1. Install Dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

### 2. Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Edit .env file with your configuration
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### 3. Start Development Server

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

The application will be available at http://localhost:5173

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # shadcn/ui components
├── lib/                 # Utility functions and API client
├── pages/               # Page components
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## Components

### UI Components
- **Button** - Versatile button component with multiple variants
- More components can be added from shadcn/ui

### Pages
- **Home** (`/`) - Landing page
- **Offers** (`/offers`) - List of offers
- **Offer Detail** (`/offers/:id`) - Individual offer view

## API Integration

The application includes a configured Axios client for communicating with the backend:

- **Base URL**: Configurable via `VITE_API_BASE_URL` environment variable
- **Credentials**: Supports cookies for authentication (`withCredentials: true`)
- **Interceptors**: Request/response interceptors for error handling
- **Endpoints**: Predefined API endpoint functions

### Available API Functions

```typescript
import { checkHealth, getOffers, getOffer } from './lib/api';

// Health check
const health = await checkHealth();

// Get offers list
const offers = await getOffers();

// Get single offer
const offer = await getOffer('123');
```

## Styling

### Tailwind CSS
- Utility-first CSS framework
- Custom color scheme with CSS variables
- Responsive design utilities
- Dark mode support

### shadcn/ui
- Accessible component library
- Consistent design system
- Customizable component variants
- Built on Radix UI primitives

## Development

### Adding New Components
1. Create component in `src/components/`
2. Export from component index if needed
3. Import and use in pages

### Adding New Pages
1. Create page component in `src/pages/`
2. Add route to `App.tsx`
3. Update navigation if needed

### Styling Guidelines
- Use Tailwind CSS utilities for styling
- Follow shadcn/ui design patterns
- Maintain consistent spacing and typography
- Use CSS variables for theme colors

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api/v1` |
| `VITE_APP_NAME` | Application name | `Bolsa Frontend` |
| `VITE_APP_VERSION` | Application version | `1.0.0` |

## Build and Deployment

### Production Build
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

### Deployment
- Build the application: `npm run build`
- Deploy the `dist/` folder to your hosting service
- Ensure environment variables are set correctly

## Troubleshooting

### Common Issues

#### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port.

#### API Connection Issues
- Verify backend is running on the correct port
- Check CORS configuration in backend
- Verify `VITE_API_BASE_URL` in `.env` file

#### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run type-check`
- Verify all dependencies are installed

### Development Tips

- Use React DevTools for debugging
- Check browser console for API errors
- Use Network tab to monitor API requests
- Enable Tailwind CSS IntelliSense in VS Code

## Contributing

1. Follow the existing code style
2. Use TypeScript for all new code
3. Add proper type definitions
4. Test your changes thoroughly
5. Update documentation as needed

## License

This project is part of the Bolsa workspace.
