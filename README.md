# 🛡️ WAF Security Dashboard

![App Preview](https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1200&h=300&fit=crop&auto=format)

A comprehensive Web Application Firewall (WAF) Security Dashboard built with Astro, providing real-time attack monitoring, domain protection management, and security analytics powered by Cosmic CMS.

## ✨ Features

- **Real-time Security Dashboard** - Live monitoring of protected domains and attack statistics
- **Attack Pattern Library** - Comprehensive catalog of detected threats with detection patterns and mitigation strategies
- **Domain Protection Management** - View and manage protected domains with activation status and protection levels
- **Security Log Analysis** - Detailed log viewer with filtering capabilities by severity, attack type, and detection layer
- **Interactive Analytics** - Visual representations of security metrics and threat distribution
- **Responsive Design** - Optimized for all devices with modern Tailwind CSS styling
- **Server-side Rendering** - Lightning-fast performance with Astro's static site generation
- **Cosmic CMS Integration** - Dynamic content management for security data and configurations

## 🚀 Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=690edfc3fb7423bbdde4e16d&clone_repository=690f073bfb7423bbdde4e31b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Great — below is a single, ready-to-paste AI development prompt that asks an AI/code-generator (Bolt.ai, Emeget.sh, Replit Agent, etc.) to build the full project you described and package it into a ZIP with setup scripts and a testing suite (including a test payload catalog and an automated test runner).
> 
> I made sure the prompt:
> 
> Covers all attack categories you listed and implements detection/mitigation strategies in both client (extension) and server (proxy WAF) layers.
> 
> Includes a domain activation flow, dashboards, PDF reports, and admin/user management.
> 
> Produces a deployable ZIP (source code + setup.sh / README.md) and a testing folder with payloads and an automated test runner (Python) to exercise every protected vector for a college demo.
> 
> Requires the generator to include safety notes (test ONLY on local/demo systems you own) and to avoid enabling misuse.
> 
> Uses Python/Flask backend, SQLite, JS browser extension and standard front-end stack as you wanted."

### Code Generation Prompt

> "Set up an Astro website powered by my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Astro** - Modern static site generator with server-side rendering
- **TypeScript** - Type-safe development with strict typing
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **Cosmic CMS** - Headless CMS for content management
- **Chart.js** - Interactive data visualization library

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with your bucket set up
- Cosmic API credentials (Bucket Slug, Read Key)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd waf-security-dashboard
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env` file in the root directory:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

4. Start the development server:
```bash
bun run dev
```

5. Open your browser to `http://localhost:4321`

## 📚 Cosmic SDK Examples

### Fetching Protected Domains

```typescript
import { cosmic } from './lib/cosmic'

// Get all protected domains with statistics
const { objects: domains } = await cosmic.objects
  .find({ type: 'protected-domains' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access domain data
domains.forEach(domain => {
  console.log(domain.title) // e.g., "demo.local"
  console.log(domain.metadata.activation_status.value) // "Active"
  console.log(domain.metadata.protection_level.value) // "Enhanced"
  console.log(domain.metadata.total_attacks_blocked) // 147
})
```

### Fetching Security Logs

```typescript
// Get recent security logs with related domain data
const { objects: logs } = await cosmic.objects
  .find({ type: 'security-logs' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)

// Filter by severity
const criticalLogs = logs.filter(log => 
  log.metadata.severity.key === 'critical'
)

// Group by attack type
const logsByType = logs.reduce((acc, log) => {
  const type = log.metadata.attack_type
  if (!acc[type]) acc[type] = []
  acc[type].push(log)
  return acc
}, {})
```

### Fetching Attack Patterns

```typescript
// Get all attack patterns with detection rules
const { objects: patterns } = await cosmic.objects
  .find({ type: 'attack-patterns' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Filter enabled patterns
const enabledPatterns = patterns.filter(pattern => 
  pattern.metadata.enabled === true
)

// Group by attack category
const patternsByCategory = patterns.reduce((acc, pattern) => {
  const category = pattern.metadata.attack_category.value
  if (!acc[category]) acc[category] = []
  acc[category].push(pattern)
  return acc
}, {})
```

## 🌐 Cosmic CMS Integration

This application integrates with your existing Cosmic CMS bucket structure:

### Content Types

1. **Protected Domains** (`protected-domains`)
   - Domain URL, activation status, owner email
   - Protection level (Standard, Enhanced, Maximum)
   - Rate limiting and whitelist IP configurations
   - Attack statistics and monitoring data

2. **Security Logs** (`security-logs`)
   - Attack type, source IP, target URL
   - Payload snippets and action taken
   - Detection layer (Client/Server/Both)
   - Severity levels and user agent data

3. **Attack Patterns** (`attack-patterns`)
   - Pattern name and attack category
   - Detection patterns (regex) and severity
   - Mitigation strategies and detection layers
   - Example payloads for testing

### Environment Variables

The following environment variables are required:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

These are automatically configured when you use the Cosmic dashboard to deploy this application.

## 🚀 Deployment Options

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in Netlify
3. Add environment variables in Netlify dashboard
4. Set build command: `bun run build`
5. Set publish directory: `dist`
6. Deploy

### Static Export

```bash
bun run build
```

The static files will be in the `dist` directory, ready for deployment to any static hosting service.

## 📝 Project Structure

```
/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable Astro components
│   ├── layouts/         # Page layouts
│   ├── pages/           # Route pages (file-based routing)
│   ├── lib/             # Utilities and Cosmic SDK setup
│   └── types.ts         # TypeScript type definitions
├── .env                 # Environment variables (not in git)
└── astro.config.mjs     # Astro configuration
```

## 🔒 Security Notes

This is a monitoring and management dashboard for WAF security. All security logs and attack patterns should be used for defensive purposes only. Never attempt to use these patterns against systems you don't own or have explicit permission to test.

## 📄 License

MIT License - feel free to use this project as a template for your own Cosmic-powered applications.

---

Built with [Cosmic](https://www.cosmicjs.com) - The Headless CMS for modern applications.

<!-- README_END -->