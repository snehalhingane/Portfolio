import React, { useEffect, useRef } from 'react';
import './ParticleBackground.css';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null, radius: 200 });
  const particlesArrayRef = useRef([]);
  const activeParticleRef = useRef({
    index: null,
    lastSwitchTime: 0,
    holdDuration: 1300,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    // Mouse move event
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.x;
      mouseRef.current.y = e.y;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
      activeParticleRef.current.index = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.driftAngle = Math.random() * Math.PI * 2;
        this.driftSpeed = Math.random() * 0.004 + 0.003;
        this.driftTurnSpeed = Math.random() * 0.0004 + 0.0002;
        
        // Color variations - mix of cyan, blue, and purple
        const colors = [
          'rgba(0, 212, 255, 0.8)',     // Cyan
          'rgba(100, 200, 255, 0.8)',   // Light Blue
          'rgba(150, 100, 255, 0.8)',   // Purple
          'rgba(0, 180, 216, 0.8)',     // Teal
          'rgba(80, 160, 255, 0.8)',    // Sky Blue
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update(isActive, time) {
        const driftDirection = this.driftAngle + (time * this.driftTurnSpeed);

        this.vx += Math.cos(driftDirection) * this.driftSpeed;
        this.vy += Math.sin(driftDirection) * this.driftSpeed;

        // Mouse interaction - attract only the selected particle slowly
        if (isActive && mouseRef.current.x != null && mouseRef.current.y != null) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = distance ? dx / distance : 0;
          const forceDirectionY = distance ? dy / distance : 0;
          const maxDistance = mouseRef.current.radius;
          const force = (maxDistance - distance) / maxDistance;

          if (distance < mouseRef.current.radius) {
            this.vx += forceDirectionX * force * 0.035;
            this.vy += forceDirectionY * force * 0.035;
          }
        }

        this.vx *= 0.985;
        this.vy *= 0.985;

        const speed = Math.sqrt((this.vx * this.vx) + (this.vy * this.vy));
        const maxSpeed = isActive ? 0.8 : 0.35;

        if (speed > maxSpeed) {
          this.vx = (this.vx / speed) * maxSpeed;
          this.vy = (this.vy / speed) * maxSpeed;
        }

        // Base movement
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
    }

    // Initialize particles
    const initParticles = () => {
      particlesArrayRef.current = [];
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
      
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArrayRef.current.push(new Particle());
      }
    };

    const chooseActiveParticle = (time) => {
      const mouse = mouseRef.current;
      const active = activeParticleRef.current;

      if (mouse.x == null || mouse.y == null) {
        active.index = null;
        return;
      }

      const activeParticle = particlesArrayRef.current[active.index];
      if (
        activeParticle &&
        time - active.lastSwitchTime < active.holdDuration
      ) {
        const dx = mouse.x - activeParticle.x;
        const dy = mouse.y - activeParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 24 && distance < mouse.radius) {
          return;
        }
      }

      let nextIndex = null;
      let nearestDistance = mouse.radius;

      particlesArrayRef.current.forEach((particle, index) => {
        if (index === active.index) return;

        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nextIndex = index;
        }
      });

      active.index = nextIndex;
      active.lastSwitchTime = time;
    };

    // Connect particles with lines
    const connectParticles = () => {
      for (let a = 0; a < particlesArrayRef.current.length; a++) {
        for (let b = a + 1; b < particlesArrayRef.current.length; b++) {
          const dx = particlesArrayRef.current[a].x - particlesArrayRef.current[b].x;
          const dy = particlesArrayRef.current[a].y - particlesArrayRef.current[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            const opacity = 1 - (distance / 150);
            ctx.strokeStyle = `rgba(0, 212, 255, ${opacity * 0.2})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArrayRef.current[a].x, particlesArrayRef.current[a].y);
            ctx.lineTo(particlesArrayRef.current[b].x, particlesArrayRef.current[b].y);
            ctx.stroke();
          }
        }
      }
    };

    // Animation loop
    const animate = (time = 0) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      chooseActiveParticle(time);

      particlesArrayRef.current.forEach((particle, index) => {
        particle.update(index === activeParticleRef.current.index, time);
        particle.draw();
      });

      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    // Reinitialize on resize
    const handleResize = () => {
      resizeCanvas();
      initParticles();
      activeParticleRef.current.index = null;
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
};

export default ParticleBackground;
