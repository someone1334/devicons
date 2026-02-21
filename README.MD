# devicons

A modern, minimalist web application for browsing and copying developer icon URLs. Built with React, TypeScript, and Bun. Inspired by devicons by Railway. All icons were taken from the Railway devicons Repository.

## Tech Stack

- **Runtime**: Bun
- **Frontend**: React 19, TypeScript
- **Backend**: Hono
- **Styling**: Tailwind CSS v4
- **Build Tool**: Bun

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your system

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

### Development

Run the development server with hot module reloading:

```bash
bun dev
```

The app will be available at `http://localhost:4000`

### Production

Build and run the production server:

```bash
bun run build
bun start
```

## Project Structure

```
devicons/
├── src/
│   ├── App.tsx           # Main application component
│   ├── index.css         # Global styles
│   └── frontend.tsx      # Frontend entry point
├── icons/                # Icon files (SVG/PNG)
├── server.ts             # Hono server
├── build.ts              # Build script
└── README.md
```

## API Endpoints

- `GET /api/icons` - Returns list of all available icons with their URLs
- `GET /icons/:filename` - Serves individual icon files

## License

MIT

## Inspired By

[devicon by Railway](https://devicons.railway.com/)
