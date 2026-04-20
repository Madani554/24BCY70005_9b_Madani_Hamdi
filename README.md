# 🚀 TechFlow - Modern Landing Page

A professional, high-performance landing page built with **Next.js 16**, **React 19**, and **Tailwind CSS**. Features advanced animations, responsive design, and modern UI/UX principles.

![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black)
![React](https://img.shields.io/badge/React-19.2.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.2.2-38B2AC)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- ✅ **Responsive Design** - Mobile-first approach, works perfectly on all devices
- ✅ **Fixed Navigation Header** - Sticky navbar with smooth scrolling navigation
- ✅ **Hero Section** - Compelling headline with CTA buttons and social proof
- ✅ **Features Grid** - 6 professional features with icons and descriptions
- ✅ **How It Works** - 4-step process visualization
- ✅ **Testimonials** - Customer social proof with ratings
- ✅ **Pricing Plans** - 3-tier pricing with feature comparison
- ✅ **FAQ Accordion** - Interactive collapsible FAQ section
- ✅ **Newsletter Signup** - Email subscription in footer
- ✅ **Rain Animation** - Canvas-based animated rain effect (background)
- ✅ **Mouse Glow Effect** - Interactive cursor-following glow animation
- ✅ **Dark Theme** - Professional dark neon aesthetic
- ✅ **Smooth Animations** - CSS and React animations for modern feel
- ✅ **SEO Optimized** - Meta tags, structured data, Open Graph
- ✅ **Performance** - Built with Turbopack, optimized for speed
- ✅ **Accessibility** - WCAG compliant, keyboard navigation

---

## 🛠 Tech Stack

### Frontend Framework
- **Next.js 16.2.4** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 5.9.3** - Type safety

### Styling
- **Tailwind CSS 4.2.2** - Utility-first CSS framework
- **PostCSS 4.2.2** - CSS transformations

### Icons & UI
- **Lucide React 1.8.0** - Icon library
- **Canvas API** - For rain animation effects

### Development Tools
- **pnpm 10.33.0** - Fast package manager
- **ESLint 9.39.4** - Code linting
- **Turbopack** - Next-generation bundler

---

## 📦 Installation

### Prerequisites
- Node.js v24.14.1 or higher
- pnpm 10.33.0 (or npm/yarn)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/techflow-landing.git
   cd techflow-landing
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Build for production**
   ```bash
   pnpm build
   pnpm start
   ```

---

## � Docker Setup

### Prerequisites
- Docker (v20.10+)
- Docker Compose (v2.0+)

### Quick Start with Docker Compose

1. **Build and run the application** (recommended)
   ```bash
   docker-compose up --build
   ```
   This will:
   - Download Node.js Alpine image (~43MB)
   - Install pnpm and dependencies
   - Build your Next.js app for production
   - Start the server on port 3000

2. **Access the application**
   - Open in browser: **http://localhost:3000**

3. **View live logs**
   ```bash
   docker-compose logs -f app
   ```

4. **Run in background**
   ```bash
   docker-compose up -d
   ```

5. **Stop and remove containers**
   ```bash
   docker-compose down
   ```

### Using Docker CLI

1. **Build the Docker image**
   ```bash
   docker build -t techflow-landing .
   ```

2. **Run the container** (production)
   ```bash
   docker run -p 3000:3000 techflow-landing
   ```

3. **Run with volume mount** (for development with live-reload)
   ```bash
   docker run -it -p 3000:3000 -v $(pwd):/app techflow-landing pnpm dev
   ```

### Docker Architecture

**Multi-stage Build Process:**
- **Stage 1 (deps)**: Installs Node.js and project dependencies
- **Stage 2 (builder)**: Builds the Next.js application
- **Stage 3 (runner)**: Lightweight production image with only production dependencies

### Docker Files Explained

| File | Purpose |
|------|---------|
| **Dockerfile** | Multi-stage build optimized for production (minimal image size) |
| **docker-compose.yml** | Orchestration config for local development & testing |
| **.dockerignore** | Excludes unnecessary files from build context |

### Environment

The container runs:
- **Base Image**: `node:20-alpine` (lightweight, ~150MB)
- **Package Manager**: pnpm (fast, reliable)
- **Final Image Size**: ~300-400MB
- **Port Mapping**: 3000 → 3000

---

## �🚀 Usage

### Development
Start the development server with hot-reload:
```bash
pnpm dev
```

The application will be available at:
- **http://localhost:3000** (primary)
- **http://localhost:3001** (if port 3000 is busy)
- **http://172.21.200.67:3000** (network access)

👉 **[Open in Browser - http://localhost:3000](http://localhost:3000)**

### Production Build
Build the project for production:
```bash
pnpm build
```

Start the production server:
```bash
pnpm start
```

### Linting
Check code quality:
```bash
pnpm lint
```

---

## 📁 Folder Structure

```
.
├── app/
│   ├── components/
│   │   ├── Header.tsx              # Navigation bar (Client Component)
│   │   ├── Hero.tsx                # Hero section with CTA
│   │   ├── Features.tsx            # Features grid (6 items)
│   │   ├── HowItWorks.tsx          # 4-step process section
│   │   ├── Testimonials.tsx        # Customer testimonials
│   │   ├── Pricing.tsx             # Pricing plans (3 tiers)
│   │   ├── FAQ.tsx                 # FAQ accordion (Client Component)
│   │   ├── Footer.tsx              # Footer with links & newsletter
│   │   ├── RainEffect.tsx          # Canvas rain animation
│   │   ├── MouseGlowEffect.tsx     # Mouse-following glow effect
│   │   └── GlowButton.tsx          # Interactive glow button
│   ├── layout.tsx                  # Root layout with SEO metadata
│   ├── page.tsx                    # Main landing page
│   └── globals.css                 # Global styles & animations
├── public/
│   └── neon-bg.svg                 # Neon background SVG
├── package.json                    # Dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.ts              # Tailwind CSS configuration
├── next.config.ts                  # Next.js configuration
├── postcss.config.mjs              # PostCSS configuration
└── README.md                       # This file
```

---

## 🎨 Components Overview

### Header Component
- Fixed position navbar
- Mobile-responsive hamburger menu
- Smooth section navigation
- Gradient branding

### Hero Section
- Full-screen height with animation
- Gradient background with blob effects
- Dual CTA buttons (Primary + Secondary)
- Company trust badges

### Features Section
- 6-column grid (responsive)
- Icon cards with hover effects
- Professional descriptions

### Pricing Section
- 3 pricing tiers
- Feature comparison
- "Most Popular" highlight
- CTA buttons per plan

### FAQ Section
- Interactive accordion
- Smooth animations
- Expandable/collapsible design

### Footer
- Multiple link categories
- Newsletter subscription form
- Social media icons
- Company information

### Advanced Effects
- **RainEffect** - Canvas-based falling rain with particle physics
- **MouseGlowEffect** - Interactive glow following mouse cursor
- **GlowButton** - Buttons with interactive glow effects

---

## 🎯 Key Features Explained

### Rain Animation
- Canvas-based particle system
- Smooth falling animation
- Behind all content (z-index: 1)
- pointer-events: none (doesn't block clicks)
- CSS-based accumulation effect

### Mouse Glow Effect
- requestAnimationFrame for smooth animation
- Follows cursor with easing
- Multi-layer glow effect
- Doesn't block interaction

### Responsive Design Breakpoints
- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px (lg)
- **Desktop**: > 1024px

### SEO Optimization
- Meta tags (title, description, keywords)
- Open Graph tags for social sharing
- Twitter card support
- Structured semantic HTML

---

## 🚀 Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting with dynamic imports
- ✅ Tailwind CSS purging of unused styles
- ✅ Minified production builds
- ✅ Turbopack for fast compilations
- ✅ CSS-in-JS animations (hardware accelerated)
- ✅ Lazy loading for components

---

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## 🔧 Configuration

### Tailwind CSS
Configured in `tailwind.config.ts`:
- Custom animations
- Extended color palette
- Responsive utilities

### Next.js
Configured in `next.config.ts`:
- Turbopack support
- Image optimization
- ESLint integration

### TypeScript
Configured in `tsconfig.json`:
- Strict type checking
- ES2017 target
- Path aliases (@/*)

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Lucide Icons](https://lucide.dev)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo to Netlify
- **AWS Amplify**: Use AWS Amplify Console
- **Docker**: Create Docker image and deploy

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=your_api_url
```

---

## 📈 Future Improvements

- [ ] Dark/Light mode toggle
- [ ] Multi-language support (i18n)
- [ ] Blog section with MDX
- [ ] Contact form with email backend
- [ ] Animation improvements with Framer Motion
- [ ] GraphQL API integration
- [ ] Admin dashboard
- [ ] User authentication
- [ ] Payment integration (Stripe)
- [ ] Analytics integration (Google Analytics)
- [ ] A/B testing capabilities
- [ ] Progressive Web App (PWA) support

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 💬 Support

For questions and support:
- 📧 Email: support@techflow.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/techflow-landing/issues)
- 💡 Discussions: [GitHub Discussions](https://github.com/yourusername/techflow-landing/discussions)

---

## 👨‍💻 Author

**Madani Hamdi** (Experiment: 8b)
- 💼 [LinkedIn](https://www.linkedin.com/in/madani-hamdi-b282b0341/)
- 🐙 [GitHub](https://github.com/Albaklai)


---

## 📸 Screenshots

### Hero Section
*Screenshot of the compelling hero section with CTA buttons*

### Features Section
*Screenshot of the 6-feature grid layout*

### Pricing Section
*Screenshot of the 3-tier pricing plans*

### Mobile Responsive
*Screenshot showing mobile-responsive design*

---

## 🎉 Acknowledgments

- Next.js team for the amazing framework
- Tailwind Labs for Tailwind CSS
- The React community for excellent tools and libraries
- Icon designers for Lucide React icons

---

**Made with ❤️ using Next.js, React, and Tailwind CSS**

**Project:** Experiment 8b Landing Page  
**Author:** Madani Hamdi  
**Last Updated:** April 20, 2026  

