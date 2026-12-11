import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  velocityX: number;
  velocityY: number;
  radius: number;
};

type Pointer = { x: number; y: number } | null;

type ContactParticleEffectProps = {
  maskSrc: string;
};

const SOURCE_SIZE = 192;
const SAMPLE_GAP = 2;
const POINTER_RADIUS = 68;

function ContactParticleEffect({ maskSrc }: ContactParticleEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let particles: Particle[] = [];
    let pointer: Pointer = null;
    let frameId = 0;
    let width = 0;
    let height = 0;
    let primaryColor = "#e3bf62";
    let secondaryColor = "#ffffff";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const draw = () => {
      frameId = 0;
      context.clearRect(0, 0, width, height);
      let particlesMoving = false;

      particles.forEach((particle, index) => {
        let forceX = (particle.targetX - particle.x) * 0.045;
        let forceY = (particle.targetY - particle.y) * 0.045;

        if (pointer && !reducedMotion.matches) {
          const deltaX = particle.x - pointer.x;
          const deltaY = particle.y - pointer.y;
          const distance = Math.hypot(deltaX, deltaY);
          if (distance > 0 && distance < POINTER_RADIUS) {
            const strength = (1 - distance / POINTER_RADIUS) * 2.8;
            forceX += (deltaX / distance) * strength;
            forceY += (deltaY / distance) * strength;
          }
        }

        particle.velocityX = (particle.velocityX + forceX) * 0.84;
        particle.velocityY = (particle.velocityY + forceY) * 0.84;
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        if (
          Math.abs(particle.velocityX) > 0.08 ||
          Math.abs(particle.velocityY) > 0.08 ||
          Math.abs(particle.targetX - particle.x) > 0.35 ||
          Math.abs(particle.targetY - particle.y) > 0.35
        ) {
          particlesMoving = true;
        }

        context.fillStyle = index % 9 === 0 ? secondaryColor : primaryColor;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      if (particlesMoving && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const scheduleDraw = () => {
      if (!frameId) frameId = window.requestAnimationFrame(draw);
    };

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = SOURCE_SIZE;
    maskCanvas.height = SOURCE_SIZE;
    const maskContext = maskCanvas.getContext("2d", { willReadFrequently: true });
    if (!maskContext) return;

    const maskImage = new Image();
    maskImage.onload = () => {
      maskContext.clearRect(0, 0, SOURCE_SIZE, SOURCE_SIZE);
      maskContext.drawImage(maskImage, 0, 0, SOURCE_SIZE, SOURCE_SIZE);
      const pixels = maskContext.getImageData(0, 0, SOURCE_SIZE, SOURCE_SIZE).data;
      const sourcePoints: Array<{ x: number; y: number }> = [];

      for (let y = 0; y < SOURCE_SIZE; y += SAMPLE_GAP) {
        for (let x = 0; x < SOURCE_SIZE; x += SAMPLE_GAP) {
          const pixel = (y * SOURCE_SIZE + x) * 4;
          const luminance =
            pixels[pixel] * 0.2126 + pixels[pixel + 1] * 0.7152 + pixels[pixel + 2] * 0.0722;
          if (pixels[pixel + 3] > 128 && luminance < 100) sourcePoints.push({ x, y });
        }
      }

      if (sourcePoints.length === 0) return;

      const resize = () => {
        const bounds = canvas.getBoundingClientRect();
        if (bounds.width === 0 || bounds.height === 0) return;

        width = bounds.width;
        height = bounds.height;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const scale = (Math.min(width, height) * 0.84) / SOURCE_SIZE;
        const offsetX = (width - SOURCE_SIZE * scale) / 2;
        const offsetY = (height - SOURCE_SIZE * scale) / 2;
        const spread = reducedMotion.matches ? 0 : Math.min(width, height) * 0.13;

        particles = sourcePoints.map((point) => {
          const targetX = offsetX + point.x * scale;
          const targetY = offsetY + point.y * scale;
          return {
            x: targetX + (Math.random() - 0.5) * spread * 2,
            y: targetY + (Math.random() - 0.5) * spread * 2,
            targetX,
            targetY,
            velocityX: 0,
            velocityY: 0,
            radius: 0.85 + Math.random() * 0.55,
          };
        });

        const styles = getComputedStyle(canvas);
        primaryColor = styles.getPropertyValue("--hero-gold").trim() || primaryColor;
        secondaryColor = styles.getPropertyValue("--hero-text").trim() || secondaryColor;
        scheduleDraw();
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      resize();

      const onPointerMove = (event: PointerEvent) => {
        if (reducedMotion.matches) return;
        const bounds = canvas.getBoundingClientRect();
        pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
        scheduleDraw();
      };

      const onPointerLeave = () => {
        pointer = null;
        scheduleDraw();
      };

      const themeObserver = new MutationObserver(() => {
        const styles = getComputedStyle(canvas);
        primaryColor = styles.getPropertyValue("--hero-gold").trim() || primaryColor;
        secondaryColor = styles.getPropertyValue("--hero-text").trim() || secondaryColor;
        scheduleDraw();
      });

      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      const onMotionPreferenceChange = () => {
        pointer = null;
        if (reducedMotion.matches) {
          particles.forEach((particle) => {
            particle.x = particle.targetX;
            particle.y = particle.targetY;
            particle.velocityX = 0;
            particle.velocityY = 0;
          });
          if (frameId) window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
        scheduleDraw();
      };

      canvas.addEventListener("pointermove", onPointerMove, { passive: true });
      canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
      reducedMotion.addEventListener("change", onMotionPreferenceChange);

      cleanup = () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      };
    };

    let cleanup = () => {};
    maskImage.src = maskSrc;

    return () => {
      cleanup();
      maskImage.onload = null;
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [maskSrc]);

  return <canvas ref={canvasRef} className="contact-particle-canvas" aria-hidden="true" />;
}

export default ContactParticleEffect;
