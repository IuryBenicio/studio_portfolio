import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  color: string;
  frequency: number;
}

export const TechHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Mouse tracking with smooth target damping
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isActive: false,
      radius: 180,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isActive = true;
    };

    const handleMouseLeave = () => {
      mouse.isActive = false;
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Colors: Cyan Electric, Deep Sky, Violet/Purple Accent
    const colors = [
      'rgba(0, 229, 255, ',   // Electric Cyan
      'rgba(0, 180, 255, ',   // Deep Sky Blue
      'rgba(168, 85, 247, ',  // Purple Violet
      'rgba(56, 189, 248, ',  // Light Cyan
    ];

    const isMobile = width < 768;
    // Create particles - lighter on mobile for high FPS scroll performance
    const particleCount = isMobile 
      ? Math.min(Math.floor((width * height) / 18000), 30)
      : Math.min(Math.floor((width * height) / 12000), 85);
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const baseR = Math.random() * 2 + 1;
      const colorBase = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: baseR,
        baseRadius: baseR,
        alpha: Math.random() * 0.6 + 0.2,
        color: colorBase,
        frequency: Math.random() * 0.02 + 0.005,
      });
    }

    let wavePhase = 0;

    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Deep Gradient Background: Black to rich deep purple
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, '#06030a');
      bgGradient.addColorStop(0.45, '#120726');
      bgGradient.addColorStop(0.8, '#1b0933');
      bgGradient.addColorStop(1, '#080411');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle radial lighting centered on cursor
      const cursorGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        Math.max(width, height) * 0.45
      );
      cursorGlow.addColorStop(0, 'rgba(0, 229, 255, 0.12)');
      cursorGlow.addColorStop(0.4, 'rgba(147, 51, 234, 0.08)');
      cursorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = cursorGlow;
      ctx.fillRect(0, 0, width, height);

      wavePhase += 0.015;

      // 2. Draw Digital Audio Frequency Waveforms across the background
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseLineY = height * (0.35 + w * 0.18);
        const amplitude = 25 + w * 12;
        const speed = wavePhase * (w % 2 === 0 ? 1 : -0.8);

        ctx.moveTo(0, baseLineY);
        for (let x = 0; x <= width; x += 10) {
          // Calculate distance to mouse for interactive wave distortion
          const dx = x - mouse.x;
          const dy = baseLineY - mouse.y;
          const distToMouse = Math.sqrt(dx * dx + dy * dy);
          const mouseEffect = distToMouse < 250 ? (1 - distToMouse / 250) * 35 : 0;

          const y =
            baseLineY +
            Math.sin(x * 0.006 + speed + w) * amplitude +
            Math.cos(x * 0.012 - speed) * (amplitude * 0.4) +
            (yDistortion => (Math.sin(x * 0.03 + speed) > 0 ? yDistortion : -yDistortion))(mouseEffect);

          ctx.lineTo(x, y);
        }

        const waveGrad = ctx.createLinearGradient(0, 0, width, 0);
        waveGrad.addColorStop(0, 'rgba(0, 229, 255, 0)');
        waveGrad.addColorStop(0.3, w === 1 ? 'rgba(168, 85, 247, 0.25)' : 'rgba(0, 229, 255, 0.3)');
        waveGrad.addColorStop(0.7, w === 2 ? 'rgba(0, 180, 255, 0.25)' : 'rgba(192, 132, 252, 0.2)');
        waveGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');

        ctx.strokeStyle = waveGrad;
        ctx.lineWidth = w === 0 ? 1.5 : 1;
        ctx.stroke();
      }

      // 3. Update & Draw Particles and Vector Mesh
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Bounce at boundaries with smooth padding
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction (Repulsion / Dispersion flow)
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 2.5;
          p.y -= Math.sin(angle) * force * 2.5;
          p.radius = p.baseRadius + force * 2.5;
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.05;
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Connect particles with fine vector lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

          if (pdist < 130) {
            const lineAlpha = (1 - pdist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Connect particle to mouse cursor if within interactive range
        if (dist < mouse.radius) {
          const mouseLineAlpha = (1 - dist / mouse.radius) * 0.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${mouseLineAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 4. Draw interactive central cursor audio pulse node
      if (mouse.isActive) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.8)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 12 + Math.sin(wavePhase * 4) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (canvas.parentElement) {
        resizeObserver.unobserve(canvas.parentElement);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ display: 'block', touchAction: 'pan-y' }}
    />
  );
};
