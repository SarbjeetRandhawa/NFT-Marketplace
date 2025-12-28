# NFT Marketplace Landing Page

A modern, responsive NFT marketplace landing page built with React and Vite.

## Features

- **Landing Page**: Beautiful hero section, featured NFTs, trending collections, popular artists, and community CTA
- **About Page**: Information about the platform, mission, and story
- **Contact Page**: Contact form and information
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI**: Dark theme with purple/blue gradients and smooth animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
 ├─ components/          # Reusable UI components
 │   ├─ Navbar.jsx       # Navigation bar
 │   ├─ Hero.jsx         # Hero section with stats
 │   ├─ FeaturedNFT.jsx  # Featured Bitcoin Art Work
 │   ├─ Trending.jsx     # Trending NFTs section
 │   ├─ Artists.jsx      # Popular artists section
 │   ├─ CTA.jsx          # Community call-to-action
 │   ├─ Footer.jsx       # Footer component
 │   └─ ...
 ├─ pages/               # Page components
 │   ├─ Home.jsx         # Landing page
 │   ├─ About.jsx        # About page
 │   └─ Contact.jsx      # Contact page
 ├─ styles/              # Global styles
 │   ├─ globals.css      # Global CSS variables and styles
 │   └─ background.css   # Background gradient utilities
 └─ App.jsx              # Main app component with routing
```

## Technologies Used

- React 18
- React Router DOM
- Vite
- CSS3 (Custom Properties, Grid, Flexbox)

## Design Notes

- Removed "Store", "Games", and "Connect Wallet" from the navbar as requested
- All components are fully responsive with breakpoints at 1024px, 768px, and 480px
- Uses CSS custom properties for consistent theming
- Smooth transitions and hover effects throughout

## License

This project is created as an assignment.


