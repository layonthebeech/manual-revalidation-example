# Manual Revalidate - Next.js App

A simple Next.js application that provides a UI for manually revalidating paths using Next.js's `revalidatePath` function.

## Features

- Simple UI with input field for the path to revalidate
- Optional endpoint configuration via environment variable or input field
- Built with Next.js 14 App Router
- Ready to deploy on Vercel

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file (or set in Vercel dashboard) with:

```env
# Optional: Set a default endpoint
NEXT_PUBLIC_REVALIDATE_ENDPOINT=/api/revalidate

# Security: Set a secret token to protect the endpoint (recommended for production)
# Generate a strong secret: openssl rand -base64 32
REVALIDATE_SECRET=your-secret-token-here

# Optional: Auto-fill secret in UI (less secure - exposes secret to client)
# NEXT_PUBLIC_REVALIDATE_SECRET=your-secret-token-here
```

- `NEXT_PUBLIC_REVALIDATE_ENDPOINT`: Sets the default endpoint (can be overridden in UI)
- `REVALIDATE_SECRET`: **Required for production** - protects the endpoint from unauthorized access
- `NEXT_PUBLIC_REVALIDATE_SECRET`: Optional convenience variable (less secure as it's exposed to client)

### Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard if needed
4. Deploy!

The app will be automatically deployed and ready to use.

## Usage

1. Enter the path you want to revalidate (e.g., `/example-page`)
2. Optionally specify a custom endpoint (defaults to `/api/revalidate`)
3. If `REVALIDATE_SECRET` is set, enter the secret token in the password field
4. Click "Revalidate Path"
5. The path will be revalidated using Next.js's `revalidatePath` function

## API Route

The app includes an API route at `/api/revalidate` that accepts POST requests with:

**Headers:**
- `Content-Type: application/json`
- `x-revalidate-secret: <your-secret>` (required if `REVALIDATE_SECRET` env var is set)

**Body:**
```json
{
  "path": "/your-path-to-revalidate"
}
```

## Security

The endpoint is protected by a secret token system:

1. **Set `REVALIDATE_SECRET`** environment variable in production (server-side only)
2. **Include the secret** in the `x-revalidate-secret` header when making requests
3. If the secret is not set, the endpoint is unprotected (development only)

**Generate a strong secret:**
```bash
openssl rand -base64 32
```

**Security Options:**
- ✅ **Recommended**: Set `REVALIDATE_SECRET` and enter it manually in the UI (most secure)
- ⚠️ **Convenience**: Set `NEXT_PUBLIC_REVALIDATE_SECRET` to auto-fill (less secure - exposed to client)
- ❌ **Not recommended**: Leave unset in production (endpoint is publicly accessible)

