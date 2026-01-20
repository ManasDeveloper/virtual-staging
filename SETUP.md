# Quick Setup Guide

## Updated to Use Real Image Generation

The app now uses **Gemini 2.5 Flash Image** for actual AI image generation (not just descriptions).

## Steps to Run

### 1. Reinstall Dependencies

Since we updated from `@google/generative-ai` to `@google/genai`, you need to reinstall:

```bash
# Remove old package
rm -rf node_modules package-lock.json

# Install new dependencies
npm install
```

### 2. Configure API Key

Make sure your `.env.local` file exists and contains your Gemini API key:

```bash
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

### 3. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## What Changed

### Before (Issue)
- Used `@google/generative-ai` package
- Only analyzed images and returned text descriptions
- Generated image was identical to original (placeholder)

### After (Fixed)
- Uses `@google/genai` package (newer SDK)
- Actual image generation with `gemini-2.5-flash-image` model
- Generates unique, styled interior designs
- Preserves room layout while changing aesthetics

## Model Details

- **Text Generation**: `gemini-2.0-flash` (for style suggestions)
- **Image Generation**: `gemini-2.5-flash-image` (for virtual staging)

## Cost

- Each generated image: ~$0.039 (1290 tokens × $30 per million tokens)
- Style suggestions: Minimal text generation cost

## Troubleshooting

### Error: "models/gemini-xxx is not found"

Make sure you reinstalled dependencies with the new `@google/genai` package.

### Error: "Invalid API key"

Check your `.env.local` file and ensure GEMINI_API_KEY is set correctly.

### Images still look the same

This was the original issue. After updating to `@google/genai` with `gemini-2.5-flash-image`, images should be genuinely different with the selected style applied.
