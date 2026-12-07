import React from 'react';

// React Bits-inspired Spotlight Card: a reusable pointer-following highlight surface.
export default function SpotlightCard({ className = '', children, ...props }) {
  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };
  return <div {...props} className={`rb-spotlight-card ${className}`} onPointerMove={onPointerMove}>{children}</div>;
}
