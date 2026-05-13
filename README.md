# AI Job Description Generator

An AI-powered web application that generates professional job descriptions using Next.js and the Llama 3 model via Groq. 

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Model**: Llama 3.3 70B Versatile (via [Groq](https://groq.com/))
- **AI SDK**: [Vercel AI SDK](https://sdk.vercel.ai/docs)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- A free API key from [Groq Console](https://console.groq.com/keys)

### 1. Clone & Install
Install the dependencies:
```bash
npm install
```

### 2. Environment Setup
Rename the `.env.example` file to `.env.local` (or create a new `.env.local` file):
```bash
cp .env.example .env.local
```

Open `.env.local` and add your Groq API key:
```env
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Run Development Server
Start the local development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start generating job descriptions!

## 🌍 Deployment

This project is fully optimized for [Vercel](https://vercel.com).

### Quick Deploy via GitHub (Recommended)
1. Push this project to your GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. In the **Environment Variables** section, add your `GROQ_API_KEY` (and any other keys from your `.env.local`).
5. Click **Deploy**.

### Deploy via Vercel CLI
If you prefer deploying directly from your terminal:
```bash
# Install Vercel CLI
npm i -g vercel

# Initialize and link project
vercel

# After linking, add your Environment Variables via the Vercel Dashboard for this new project

# Finally, deploy to production
vercel --prod
```

## 📝 License
MIT
