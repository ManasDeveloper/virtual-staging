# AI Virtual Staging Web App

MVP application for AI-powered interior design virtual staging using Next.js and Google Gemini API.

## Features

- Single-page dark UI with premium design
- Upload interior images (PNG/JPG)
- AI-suggested interior design styles via Gemini
- Style selection dropdown
- Generate redesigned interiors
- Side-by-side comparison view
- Download generated images
- Framer Motion animations

## Prerequisites

- Node.js 18+ installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Gemini API key:

```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Click "Choose Image" to upload an interior photo
2. Select a design style from the dropdown (auto-populated by AI)
3. Click "Generate Design" to create the redesigned interior
4. View original and generated images side by side
5. Click "Download" to save the generated image

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── styles/
│   │   │   └── route.ts          # Gemini text API for style suggestions
│   │   └── generate/
│   │       └── route.ts          # Gemini image generation endpoint
│   ├── globals.css               # Global styles and Tailwind imports
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Main application page
├── .env.local.example            # Environment variables template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: Google Gemini API (`@google/genai`) with native image generation

## API Routes

### GET /api/styles

Fetches 6 AI-suggested interior design styles.

**Response**:
```json
{
  "styles": ["Scandinavian", "Modern", "Minimalist", "Industrial", "Mediterranean", "Japandi"]
}
```

### POST /api/generate

Generates redesigned interior based on uploaded image and selected style using Gemini 2.5 Flash Image model.

**Request**:
```json
{
  "image": "data:image/jpeg;base64,...",
  "style": "Scandinavian"
}
```

**Response**:
```json
{
  "success": true,
  "generatedImage": "data:image/png;base64,...",
  "description": "Interior redesigned in Scandinavian style"
}
```

## Important Notes

### Image Generation

This app uses **Gemini 2.5 Flash Image** (`gemini-2.5-flash-image`) for native AI image generation. The model:
- Generates photorealistic interior redesigns
- Preserves room layout while changing style
- Costs $0.039 per generated image (~1290 tokens)
- Includes SynthID watermark on generated images
- Supports 1024px resolution

### Current MVP Limitations

1. **No Authentication**: No user accounts or authentication system
2. **No Database**: All operations are stateless
3. **No Payment System**: Free to use (subject to API limits)
4. **Single Image Generation**: One style at a time (no batch processing)

### Production Enhancements

To make this production-ready:

1. **User Authentication**: Add NextAuth.js or Clerk
2. **Database**: Store user uploads and generations (PostgreSQL + Prisma)
3. **File Storage**: Use AWS S3 or Cloudinary for images
4. **Rate Limiting**: Implement API rate limits per user
5. **Payment**: Integrate Stripe for credits/subscriptions
6. **Error Handling**: Enhanced error messages and retry logic
7. **Testing**: Add Jest + React Testing Library
8. **Analytics**: Track usage with Google Analytics or Mixpanel
9. **Image History**: Allow users to browse previous generations
10. **Advanced Options**: Aspect ratio, resolution, multiple styles

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
