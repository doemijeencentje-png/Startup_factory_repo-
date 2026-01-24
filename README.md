# Startup Factory Design System

A modern, comprehensive design system built for startup and SaaS applications. This design system provides a solid foundation for building consistent, accessible, and beautiful user interfaces.

## Features

- **Design Tokens**: JSON-based design tokens for colors, typography, spacing, and more
- **CSS Variables**: Native CSS custom properties for easy theming
- **Component Library**: Pre-built components for common UI patterns
- **Responsive**: Mobile-first design with responsive breakpoints
- **Modern Aesthetics**: Clean, contemporary styling perfect for startups
- **Accessible**: Built with accessibility best practices in mind
- **Lightweight**: Pure CSS, no dependencies required

## Quick Start

### 1. Include the CSS

```html
<link rel="stylesheet" href="design-system.css">
```

### 2. Use the Components

```html
<div class="container">
  <h1 class="heading-1">Welcome to Your Startup</h1>
  <p class="body-large">Build amazing products with our design system.</p>
  <button class="btn btn-primary">Get Started</button>
</div>
```

That's it! You're ready to build with the Startup Factory Design System.

## Documentation

- **[Component Library](COMPONENTS.md)** - Complete component documentation with examples
- **[Design Tokens](design-tokens.json)** - All design tokens in JSON format
- **[CSS Variables](design-system.css)** - CSS custom properties reference

## What's Included

### Design Tokens

Structured design tokens in JSON format that define:

- **Colors**: Primary, secondary, success, warning, error, and neutral palettes with 11 shades each
- **Typography**: Font families, sizes, weights, line heights, and letter spacing
- **Spacing**: Consistent spacing scale from 0.25rem to 24rem
- **Border Radius**: From subtle to fully rounded corners
- **Shadows**: 7 shadow levels for depth and elevation
- **Breakpoints**: 5 responsive breakpoints (sm, md, lg, xl, 2xl)
- **Z-Index**: Semantic layering system
- **Transitions**: Standardized animation timings

### Components

#### Typography
- 6 heading levels with display font support
- 3 body text sizes
- Caption text for metadata

#### Buttons
- 4 variants: Primary, Secondary, Outline, Ghost
- 3 sizes: Small, Default, Large
- Disabled states
- Hover and active animations

#### Cards
- Structured sections: Header, Content, Footer
- Hover effects
- Responsive padding

#### Forms
- Text inputs with validation states
- Labels and helper text
- Error messaging
- Focus states with accessibility

#### Badges
- 5 semantic variants
- Compact design for status indicators

#### Alerts
- 4 types: Success, Warning, Error, Info
- Clear visual hierarchy
- Left border accent

#### Utilities
- Spacing utilities (margin, padding)
- Flexbox helpers
- Text alignment
- Responsive container
- Display utilities

## Color Palette

### Primary (Sky Blue)
Brand color for primary actions and interactive elements.
- Base: `#0284c7`
- Range: 50-950

### Secondary (Purple)
Complementary color for secondary actions and accents.
- Base: `#9333ea`
- Range: 50-950

### Semantic Colors
- **Success**: `#22c55e` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Error**: `#ef4444` (Red)

### Neutral (Gray)
For text, borders, and backgrounds.
- Range: 50-950

## Typography

### Font Families

- **Sans**: Inter with system font fallbacks
- **Mono**: JetBrains Mono for code
- **Display**: Clash Display for headlines

### Font Scale

- **Extra Small**: 0.75rem (12px)
- **Small**: 0.875rem (14px)
- **Base**: 1rem (16px)
- **Large**: 1.125rem (18px)
- **XL**: 1.25rem (20px)
- **2XL**: 1.5rem (24px)
- **3XL**: 1.875rem (30px)
- **4XL**: 2.25rem (36px)
- **5XL**: 3rem (48px)
- **6XL**: 3.75rem (60px)
- **7XL**: 4.5rem (72px)
- **8XL**: 6rem (96px)

## Spacing System

Consistent spacing based on 0.25rem (4px) increments:

- **1**: 0.25rem (4px)
- **2**: 0.5rem (8px)
- **3**: 0.75rem (12px)
- **4**: 1rem (16px)
- **6**: 1.5rem (24px)
- **8**: 2rem (32px)
- **12**: 3rem (48px)
- **16**: 4rem (64px)
- **24**: 6rem (96px)

## Responsive Breakpoints

```css
sm:  640px   /* Small tablets */
md:  768px   /* Tablets */
lg:  1024px  /* Laptops */
xl:  1280px  /* Desktops */
2xl: 1536px  /* Large desktops */
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Using CSS Variables

All design tokens are exposed as CSS custom properties. Override them in your own stylesheet:

```css
:root {
  --color-primary-600: #your-brand-color;
  --font-sans: 'Your Font', sans-serif;
  --radius-lg: 1rem;
}
```

### Extending Components

Build on existing components by combining classes:

```html
<button class="btn btn-primary btn-lg">
  Custom Button
</button>
```

## Best Practices

### Consistency
- Use design tokens instead of hardcoded values
- Follow the spacing system for margins and padding
- Stick to the color palette

### Accessibility
- Maintain proper heading hierarchy
- Use semantic HTML elements
- Ensure sufficient color contrast
- Include focus states for interactive elements

### Performance
- Load CSS once in the document head
- Use utility classes to avoid duplicating styles
- Leverage CSS variables for dynamic theming

## Examples

### Hero Section

```html
<div class="container">
  <section class="text-center p-8">
    <h1 class="heading-1 mb-4">Build Your Dream Startup</h1>
    <p class="body-large mb-6">
      The complete design system for modern startups.
    </p>
    <div class="flex justify-center gap-4">
      <button class="btn btn-primary btn-lg">Get Started</button>
      <button class="btn btn-outline btn-lg">Learn More</button>
    </div>
  </section>
</div>
```

### Card Grid

```html
<div class="container">
  <div class="grid gap-6">
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Feature One</h3>
        <p class="card-description">Amazing capability</p>
      </div>
      <div class="card-content">
        <p>Detailed description of this feature.</p>
      </div>
      <div class="card-footer">
        <button class="btn btn-primary">Learn More</button>
      </div>
    </div>
  </div>
</div>
```

### Form Example

```html
<div class="container">
  <div class="card">
    <div class="card-header">
      <h2 class="card-title">Sign Up</h2>
      <p class="card-description">Create your account</p>
    </div>
    <div class="card-content">
      <form>
        <div class="mb-4">
          <label class="label" for="name">Full Name</label>
          <input type="text" id="name" class="input" placeholder="John Doe">
        </div>
        <div class="mb-4">
          <label class="label" for="email">Email</label>
          <input type="email" id="email" class="input" placeholder="john@example.com">
        </div>
        <div class="mb-4">
          <label class="label" for="password">Password</label>
          <input type="password" id="password" class="input">
          <span class="input-helper">Must be at least 8 characters</span>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">
          Create Account
        </button>
      </form>
    </div>
  </div>
</div>
```

## Contributing

This design system is designed to evolve with your needs. To add new components or modify existing ones:

1. Update the CSS in `design-system.css`
2. Document changes in `COMPONENTS.md`
3. Update design tokens in `design-tokens.json` if needed
4. Test across different browsers and screen sizes

## License

This design system is part of the Startup Factory project.

## Credits

Built with modern CSS and inspired by leading design systems including Tailwind CSS, Radix UI, and Chakra UI.

---

Made with care for startups building the future.
