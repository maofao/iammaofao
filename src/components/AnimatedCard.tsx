import React, { useRef, useState, useEffect } from 'react';

interface ThemeConfig {
  cardBg: string;
  border: string;
  borderHover: string;
  primary: string;
  secondary: string;
  gradient: string;
  description: string;
  buttonPrimary: string;
  buttonSecondary: string;
}

interface AnimatedCardProps {
  cardIndex: number;
  theme: string;
  currentTheme: ThemeConfig;
  hoveredCard: number | null;
  setHoveredCard: (idx: number | null) => void;
  children: React.ReactNode;
  isPet?: boolean;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  cardIndex,
  theme,
  currentTheme,
  hoveredCard,
  setHoveredCard,
  children,
  isPet = false,
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cardTransform, setCardTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)');
  const animationFrameRef = useRef<number | undefined>(undefined);

  // Линейная интерполяция
  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  // Mouse move tracking
  useEffect(() => {
    let lastTime = 0;
    const throttleDelay = 16;
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      if (currentTime - lastTime >= throttleDelay) {
        setMousePosition({ x: e.clientX, y: e.clientY });
        lastTime = currentTime;
      }
    };
    if (hoveredCard === cardIndex) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hoveredCard, cardIndex]);

  // Card animation
  useEffect(() => {
    const animate = () => {
      const lerpFactor = 0.1;
      const currentTransform = cardTransform || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
      const targetTransform = getCardTransform();
      const currentMatch = currentTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([-\d.]+), [-\d.]+, [-\d.]+\) translateZ\(([-\d.]+)px\)/);
      const targetMatch = targetTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([-\d.]+), [-\d.]+, [-\d.]+\) translateZ\(([-\d.]+)px\)/);
      if (currentMatch && targetMatch) {
        const currentRotateX = parseFloat(currentMatch[1]);
        const currentRotateY = parseFloat(currentMatch[2]);
        const currentScale = parseFloat(currentMatch[3]);
        const currentTranslateZ = parseFloat(currentMatch[4]);
        const targetRotateX = parseFloat(targetMatch[1]);
        const targetRotateY = parseFloat(targetMatch[2]);
        const targetScale = parseFloat(targetMatch[3]);
        const targetTranslateZ = parseFloat(targetMatch[4]);
        const smoothRotateX = lerp(currentRotateX, targetRotateX, lerpFactor);
        const smoothRotateY = lerp(currentRotateY, targetRotateY, lerpFactor);
        const smoothScale = lerp(currentScale, targetScale, lerpFactor);
        const smoothTranslateZ = lerp(currentTranslateZ, targetTranslateZ, lerpFactor);
        setCardTransform(`perspective(1000px) rotateX(${smoothRotateX}deg) rotateY(${smoothRotateY}deg) scale3d(${smoothScale}, ${smoothScale}, ${smoothScale}) translateZ(${smoothTranslateZ}px)`);
      } else {
        setCardTransform(targetTransform);
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    if (hoveredCard === cardIndex) {
      animate();
    } else {
      setCardTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)');
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
    // eslint-disable-next-line
  }, [mousePosition, hoveredCard, cardIndex]);

  // Card transform calculation
  const getCardTransform = () => {
    if (hoveredCard !== cardIndex) {
      return 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
    }
    const card = document.getElementById(`card-${cardIndex}`);
    if (!card) return 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = mousePosition.x - centerX;
    const deltaY = mousePosition.y - centerY;
    const maxRotateX = 8;
    const maxRotateY = 8;
    const rotateX = Math.max(-maxRotateX, Math.min(maxRotateX, (deltaY / (rect.height / 2)) * -maxRotateX));
    const rotateY = Math.max(-maxRotateY, Math.min(maxRotateY, (deltaX / (rect.width / 2)) * maxRotateY));
    const scale = 1.02;
    const translateZ = 10;
    return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(${translateZ}px)`;
  };

  return (
    <div
      className="group relative perspective-1000"
      onMouseEnter={() => setHoveredCard(cardIndex)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <div
        id={`card-${cardIndex}`}
        style={{
          transform: cardTransform,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        }}
        className={`${currentTheme.cardBg} backdrop-blur-sm rounded-xl p-6 border ${currentTheme.border} ${currentTheme.borderHover} hover:shadow-2xl relative overflow-hidden pokemon-card card-shadow glow-border`}
      >
        {children}
      </div>
    </div>
  );
};
