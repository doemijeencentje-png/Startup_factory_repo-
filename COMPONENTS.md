# Component Library

A comprehensive component library for Startup Factory applications. Built with modern CSS and design tokens.

## Table of Contents

- [Typography](#typography)
- [Buttons](#buttons)
- [Cards](#cards)
- [Forms](#forms)
- [Badges](#badges)
- [Alerts](#alerts)
- [Utilities](#utilities)

---

## Typography

Typography components for consistent text hierarchy across your application.

### Headings

```html
<h1 class="heading-1">Extra Large Heading</h1>
<h2 class="heading-2">Large Heading</h2>
<h3 class="heading-3">Medium Heading</h3>
<h4 class="heading-4">Regular Heading</h4>
<h5 class="heading-5">Small Heading</h5>
<h6 class="heading-6">Extra Small Heading</h6>
```

### Body Text

```html
<p class="body-large">Large body text for emphasis or lead paragraphs.</p>
<p class="body-base">Regular body text for main content.</p>
<p class="body-small">Small body text for secondary content.</p>
<span class="caption">Caption text for labels and metadata.</span>
```

### Design Tokens

- Font families: `--font-sans`, `--font-mono`, `--font-display`
- Font sizes: `--text-xs` through `--text-8xl`
- Font weights: `--font-light` through `--font-extrabold`
- Line heights: `--leading-tight` through `--leading-loose`

---

## Buttons

Interactive button components with multiple variants and sizes.

### Button Variants

```html
<!-- Primary Button -->
<button class="btn btn-primary">Primary Action</button>

<!-- Secondary Button -->
<button class="btn btn-secondary">Secondary Action</button>

<!-- Outline Button -->
<button class="btn btn-outline">Outline Action</button>

<!-- Ghost Button -->
<button class="btn btn-ghost">Ghost Action</button>

<!-- Disabled Button -->
<button class="btn btn-primary" disabled>Disabled</button>
```

### Button Sizes

```html
<button class="btn btn-primary btn-sm">Small Button</button>
<button class="btn btn-primary">Default Button</button>
<button class="btn btn-primary btn-lg">Large Button</button>
```

### Button with Icons

```html
<button class="btn btn-primary">
  <svg><!-- icon --></svg>
  <span>With Icon</span>
</button>
```

### Usage Guidelines

- Use **primary** buttons for the main call-to-action
- Use **secondary** buttons for alternative important actions
- Use **outline** buttons for less prominent actions
- Use **ghost** buttons for tertiary actions or in tight spaces
- Limit to one primary button per section

---

## Cards

Flexible container components for grouping related content.

### Basic Card

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-description">Optional description text</p>
  </div>
  <div class="card-content">
    <p>Card content goes here.</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Action</button>
    <button class="btn btn-ghost">Cancel</button>
  </div>
</div>
```

### Card Features

- Automatic hover effect with elevated shadow
- Responsive padding
- Flexible header, content, and footer sections
- Clean separation with border dividers

### Usage Guidelines

- Use cards to group related information
- Keep card content focused and scannable
- Use card headers for titles and descriptions
- Use card footers for actions

---

## Forms

Form components for user input with validation states.

### Input Fields

```html
<!-- Basic Input -->
<div>
  <label class="label" for="email">Email Address</label>
  <input
    type="email"
    id="email"
    class="input"
    placeholder="you@example.com"
  />
  <span class="input-helper">We'll never share your email.</span>
</div>

<!-- Input with Error -->
<div>
  <label class="label" for="password">Password</label>
  <input
    type="password"
    id="password"
    class="input input-error"
    placeholder="Enter password"
  />
  <span class="input-error-message">Password must be at least 8 characters.</span>
</div>

<!-- Disabled Input -->
<input type="text" class="input" disabled value="Disabled field" />
```

### Form Structure

```html
<form>
  <div class="mb-4">
    <label class="label" for="name">Full Name</label>
    <input type="text" id="name" class="input" />
  </div>

  <div class="mb-4">
    <label class="label" for="email">Email</label>
    <input type="email" id="email" class="input" />
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
```

### Input States

- **Default**: Normal input state
- **Focus**: Blue border with soft shadow
- **Error**: Red border with error message
- **Disabled**: Grayed out and non-interactive

---

## Badges

Small status indicators for categorization and labeling.

### Badge Variants

```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>
<span class="badge badge-neutral">Neutral</span>
```

### Usage Examples

```html
<!-- Status Indicator -->
<div class="flex items-center gap-2">
  <span>Project Status:</span>
  <span class="badge badge-success">Active</span>
</div>

<!-- Count Badge -->
<button class="btn btn-ghost">
  Notifications
  <span class="badge badge-error">5</span>
</button>
```

### Usage Guidelines

- Use badges for status, categories, and counts
- Choose appropriate colors based on semantic meaning
- Keep badge text short (1-2 words)

---

## Alerts

Prominent messages for important information and feedback.

### Alert Variants

```html
<!-- Success Alert -->
<div class="alert alert-success">
  <div>
    <strong>Success!</strong> Your changes have been saved.
  </div>
</div>

<!-- Warning Alert -->
<div class="alert alert-warning">
  <div>
    <strong>Warning!</strong> Your session will expire soon.
  </div>
</div>

<!-- Error Alert -->
<div class="alert alert-error">
  <div>
    <strong>Error!</strong> Something went wrong. Please try again.
  </div>
</div>

<!-- Info Alert -->
<div class="alert alert-info">
  <div>
    <strong>Info:</strong> You have new notifications.
  </div>
</div>
```

### Usage Guidelines

- **Success**: Confirm completed actions
- **Warning**: Highlight potential issues
- **Error**: Show critical problems that need attention
- **Info**: Provide helpful contextual information

---

## Utilities

Utility classes for common layout and styling needs.

### Spacing

```html
<!-- Margin Top -->
<div class="mt-1">Small top margin</div>
<div class="mt-4">Medium top margin</div>
<div class="mt-8">Large top margin</div>

<!-- Margin Bottom -->
<div class="mb-1">Small bottom margin</div>
<div class="mb-4">Medium bottom margin</div>
<div class="mb-8">Large bottom margin</div>

<!-- Padding -->
<div class="p-4">Medium padding</div>
<div class="p-6">Large padding</div>
<div class="p-8">Extra large padding</div>
```

### Flexbox

```html
<!-- Flex Container -->
<div class="flex items-center justify-between gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Centered Content -->
<div class="flex items-center justify-center">
  <div>Centered Content</div>
</div>
```

### Text Alignment

```html
<p class="text-left">Left aligned text</p>
<p class="text-center">Center aligned text</p>
<p class="text-right">Right aligned text</p>
```

### Container

```html
<div class="container">
  <!-- Content will be centered with responsive max-width -->
  <p>This content is in a responsive container.</p>
</div>
```

The container automatically adjusts its max-width based on breakpoints:
- **sm** (640px): 640px max-width
- **md** (768px): 768px max-width
- **lg** (1024px): 1024px max-width
- **xl** (1280px): 1280px max-width
- **2xl** (1536px): 1536px max-width

---

## Color System

### Primary Colors

Use for main brand elements, primary actions, and interactive elements.

- `--color-primary-50` to `--color-primary-950`
- Main color: `--color-primary-600` (#0284c7)

### Secondary Colors

Use for complementary elements and secondary actions.

- `--color-secondary-50` to `--color-secondary-950`
- Main color: `--color-secondary-600` (#9333ea)

### Semantic Colors

**Success** (Green) - Positive outcomes, confirmations
- Main: `--color-success-500` (#22c55e)

**Warning** (Amber) - Cautions, important notices
- Main: `--color-warning-500` (#f59e0b)

**Error** (Red) - Errors, destructive actions
- Main: `--color-error-500` (#ef4444)

**Neutral** (Gray) - Text, borders, backgrounds
- Range: `--color-neutral-50` to `--color-neutral-950`

---

## Shadows

```css
--shadow-xs    /* Subtle shadow for slight elevation */
--shadow-sm    /* Small shadow for cards */
--shadow-base  /* Default shadow */
--shadow-md    /* Medium shadow for hover states */
--shadow-lg    /* Large shadow for modals */
--shadow-xl    /* Extra large shadow */
--shadow-2xl   /* Maximum shadow for overlays */
```

---

## Border Radius

```css
--radius-sm    /* 0.125rem - Subtle rounding */
--radius-base  /* 0.25rem - Default rounding */
--radius-md    /* 0.375rem - Medium rounding */
--radius-lg    /* 0.5rem - Large rounding (buttons, inputs) */
--radius-xl    /* 0.75rem - Extra large (cards) */
--radius-2xl   /* 1rem - Very large */
--radius-3xl   /* 1.5rem - Maximum */
--radius-full  /* 9999px - Circular (badges, avatars) */
```

---

## Transitions

```css
--transition-fast  /* 150ms - Quick micro-interactions */
--transition-base  /* 200ms - Default animations */
--transition-slow  /* 300ms - Smooth, noticeable changes */
```

Use these for consistent animation timing across the application.
