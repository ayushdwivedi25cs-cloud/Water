# EcoPulse Animation & Design System Documentation

## EcoPulse Logo Animation

The EcoPulse logo features a sophisticated pulsing animation system:

```css
@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
  }
  50% {
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.8);
  }
}

@keyframes rotate-logo {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

### Logo Component Animation
- **Rotation**: Continuous smooth 360° rotation
- **Glow Effect**: Dynamic pulsing cyan glow
- **Scale**: Subtle breathing effect on hover
- **Duration**: 4 seconds for full rotation cycle
- **Color**: Cyan accent (#00d9ff) with darker transitions

## Hero Section Animations

### Background Orbs
- Animated mesh gradient background
- Two overlapping radial gradients (cyan and purple)
- Continuous scale animation (1 → 1.2 → 1)
- Staggered timing for depth effect

### Typography Animations
- **Main Heading**: Slide up with scale effect
- **Subheading**: Gradient text with animated background position
- **CTA Buttons**: Scale and glow on hover with smooth transitions

## Dashboard Animations

### Metric Cards
- Float animation with 3-second cycle
- Hover elevation effect
- Glow enhancement on interaction
- Trend indicators with pulse animation

### Charts
- Bar chart animations with staggered bars
- Smooth line transitions
- Interactive hover states
- Legend fade-in effects

### Health Score Widget
- Animated circular progress indicator
- Rotating SVG circle with gradient
- Stroke dash animation for progress
- Pulsing center score display

## Map Layer Animations

### Zone Markers
- Pulsing background circles
- Glowing center points
- Hover scale effects
- Animated zone labels

### GIS Layers
- Fade-in transitions
- Smooth opacity changes
- Layer toggle animations
- Hover highlighting

## Advanced Animation Techniques

### Framer Motion
- Spring animations for natural physics
- Stagger animations for sequential effects
- Scroll-triggered animations with InView
- Gesture animations (hover, tap, drag)

### GSAP (Greensock)
- Complex timeline animations
- Timeline sequencing
- Advanced easing functions
- Performance-optimized animations

### Lenis Smooth Scrolling
- Smooth scroll experience
- Momentum-based scrolling
- Mobile-friendly implementation

## Color Animation System

### Gradient Animations
```css
@keyframes gradient-shift {
  0% {
    background-position: 0% center;
  }
  50% {
    background-position: 100% center;
  }
  100% {
    background-position: 0% center;
  }
}
```

### Glow Colors
- Primary Cyan: #00d9ff
- Dark Cyan: #0099cc
- Light Cyan: #33e9ff
- Purple: #a855f7
- Emerald: #10b981

## Performance Optimization

### Animation Best Practices
1. Use `transform` and `opacity` for GPU acceleration
2. Avoid animating layout properties
3. Use `will-change` CSS property strategically
4. Implement intersection observer for scroll animations
5. Reduce animation duration on mobile devices

### Hardware Acceleration
```css
.animated-element {
  will-change: transform;
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

## Responsive Animation Adjustments

### Mobile
- Reduced animation duration (0.3s → 0.2s)
- Simplified transitions
- Disabled parallax effects
- Touch-optimized interactions

### Tablet
- Medium animation speeds
- Some parallax effects enabled
- Optimized hover states

### Desktop
- Full animation suite
- Advanced parallax effects
- Complex timeline animations

## Animation Configuration

### Default Durations
- Quick transitions: 200ms
- Standard animations: 600ms
- Slow animations: 1000ms
- Long sequences: 2000ms+

### Easing Functions
- `easeOut`: Quick entrance
- `easeInOut`: Smooth flow
- `spring`: Natural physics
- `linear`: Mechanical precision

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility Considerations

- Respects `prefers-reduced-motion`
- Alternative animations for motion-sensitive users
- Keyboard navigation animations
- Focus state animations
