# GlassPortfolio — Full Stack MERN Developer Portfolio

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full-page portfolio website with glassmorphism design system
- Dark/light mode toggle with persistent preference
- 3 color palette themes: Midnight Blue+Cyan, Deep Purple+Pink, Emerald+Teal
- Hero section: animated typing subtitle, glass CTA buttons, parallax gradient background, floating blurred shapes, cursor glow effect
- About section: glass card with profile image (soft glow border), professional summary, animated stats counters (projects, clients, experience years)
- Skills section: categorized (Frontend, Backend, Database, Tools), animated progress bars, hover-reveal icons
- Projects section: glass grid cards, tilt+glow hover effect, modal popup preview, tech stack tags, live demo + GitHub buttons
- Experience timeline: vertical animated timeline, scroll-reveal, glass nodes
- Testimonials: glass cards carousel with auto-slide
- Blog preview: 3 article cards with hover lift
- Contact section: glass form with floating labels, social media icons with hover animation
- Scroll-based reveal animations (Intersection Observer)
- Smooth section transitions and micro-interactions
- Responsive for mobile, tablet, desktop
- Backend: contact form message storage, blog post data, project data, testimonials data

### Modify
Nothing (new project).

### Remove
Nothing (new project).

## Implementation Plan
1. Backend (Motoko): store contact messages, expose read/write for projects, testimonials, blog posts
2. Frontend Hero: animated typing effect with useEffect, parallax background, cursor glow, floating shapes, glass buttons
3. Frontend About: glass card, animated counters on scroll, profile image with glow border
4. Frontend Skills: progress bar animations, category tabs, icon reveal on hover
5. Frontend Projects: glass grid, CSS tilt transform on hover, modal component, tech tags
6. Frontend Timeline: vertical timeline with scroll-reveal intersection observer
7. Frontend Testimonials: auto-sliding carousel with glass cards
8. Frontend Blog: 3-card preview with hover lift
9. Frontend Contact: floating label inputs, form submission to backend, social icon row
10. Theme system: CSS custom properties for 3 palettes + dark/light, toggle UI
11. Smooth page loader animation on mount
