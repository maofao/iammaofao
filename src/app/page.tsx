'use client';

import { useTheme } from '../hooks/useTheme';
import { themeConfig } from '../config/theme';
import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const { theme, isLoaded, changeTheme } = useTheme();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [cardTransforms, setCardTransforms] = useState<{ [key: number]: string }>({});
  const animationFrameRef = useRef<number | undefined>(undefined);

  const currentTheme = themeConfig[theme];

  // Функция линейной интерполяции для плавной анимации
  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  // Плавное отслеживание движения мыши с throttling
  useEffect(() => {
    let lastTime = 0;
    const throttleDelay = 16; // ~60fps

    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      
      if (currentTime - lastTime >= throttleDelay) {
        setMousePosition({ x: e.clientX, y: e.clientY });
        lastTime = currentTime;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Плавная анимация карточек
  useEffect(() => {
    const animateCards = () => {
      const newTransforms: { [key: number]: string } = {};
      const lerpFactor = 0.1; // Коэффициент плавности (0.1 = очень плавно)
      
      // Обрабатываем коммерческие проекты (1-3)
      for (let i = 1; i <= 3; i++) {
        const currentTransform = cardTransforms[i] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
        const targetTransform = getCardTransform(i);
        
        // Извлекаем текущие значения из строки transform
        const currentMatch = currentTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([\d.]+), [\d.]+, [\d.]+\) translateZ\(([-\d.]+)px\)/);
        const targetMatch = targetTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([\d.]+), [\d.]+, [\d.]+\) translateZ\(([-\d.]+)px\)/);
        
        if (currentMatch && targetMatch) {
          const currentRotateX = parseFloat(currentMatch[1]);
          const currentRotateY = parseFloat(currentMatch[2]);
          const currentScale = parseFloat(currentMatch[3]);
          const currentTranslateZ = parseFloat(currentMatch[4]);
          
          const targetRotateX = parseFloat(targetMatch[1]);
          const targetRotateY = parseFloat(targetMatch[2]);
          const targetScale = parseFloat(targetMatch[3]);
          const targetTranslateZ = parseFloat(targetMatch[4]);
          
          // Применяем lerp к каждому значению
          const smoothRotateX = lerp(currentRotateX, targetRotateX, lerpFactor);
          const smoothRotateY = lerp(currentRotateY, targetRotateY, lerpFactor);
          const smoothScale = lerp(currentScale, targetScale, lerpFactor);
          const smoothTranslateZ = lerp(currentTranslateZ, targetTranslateZ, lerpFactor);
          
          newTransforms[i] = `perspective(1000px) rotateX(${smoothRotateX}deg) rotateY(${smoothRotateY}deg) scale3d(${smoothScale}, ${smoothScale}, ${smoothScale}) translateZ(${smoothTranslateZ}px)`;
        } else {
          newTransforms[i] = targetTransform;
        }
      }
      
      // Обрабатываем пет проекты (11-13)
      for (let i = 11; i <= 13; i++) {
        const currentTransform = cardTransforms[i] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
        const targetTransform = getCardTransform(i);
        
        // Извлекаем текущие значения из строки transform
        const currentMatch = currentTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([\d.]+), [\d.]+, [\d.]+\) translateZ\(([-\d.]+)px\)/);
        const targetMatch = targetTransform.match(/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\) scale3d\(([\d.]+), [\d.]+, [\d.]+\) translateZ\(([-\d.]+)px\)/);
        
        if (currentMatch && targetMatch) {
          const currentRotateX = parseFloat(currentMatch[1]);
          const currentRotateY = parseFloat(currentMatch[2]);
          const currentScale = parseFloat(currentMatch[3]);
          const currentTranslateZ = parseFloat(currentMatch[4]);
          
          const targetRotateX = parseFloat(targetMatch[1]);
          const targetRotateY = parseFloat(targetMatch[2]);
          const targetScale = parseFloat(targetMatch[3]);
          const targetTranslateZ = parseFloat(targetMatch[4]);
          
          // Применяем lerp к каждому значению
          const smoothRotateX = lerp(currentRotateX, targetRotateX, lerpFactor);
          const smoothRotateY = lerp(currentRotateY, targetRotateY, lerpFactor);
          const smoothScale = lerp(currentScale, targetScale, lerpFactor);
          const smoothTranslateZ = lerp(currentTranslateZ, targetTranslateZ, lerpFactor);
          
          newTransforms[i] = `perspective(1000px) rotateX(${smoothRotateX}deg) rotateY(${smoothRotateY}deg) scale3d(${smoothScale}, ${smoothScale}, ${smoothScale}) translateZ(${smoothTranslateZ}px)`;
        } else {
          newTransforms[i] = targetTransform;
        }
      }
      
      setCardTransforms(newTransforms);
      animationFrameRef.current = requestAnimationFrame(animateCards);
    };

    if (hoveredCard !== null) {
      animateCards();
    } else {
      // Плавно возвращаем карточки в исходное положение
      const resetTransforms: { [key: number]: string } = {};
      for (let i = 1; i <= 3; i++) {
        resetTransforms[i] = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
      }
      for (let i = 11; i <= 13; i++) {
        resetTransforms[i] = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
      }
      setCardTransforms(resetTransforms);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePosition, hoveredCard, cardTransforms]);

  // Улучшенная функция для расчета угла поворота карточки
  const getCardTransform = (cardIndex: number) => {
    if (hoveredCard !== cardIndex) {
      return 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    
    const card = document.getElementById(`card-${cardIndex}`);
    if (!card) return 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = mousePosition.x - centerX;
    const deltaY = mousePosition.y - centerY;
    
    // Ограничиваем максимальные углы поворота для более естественного эффекта
    const maxRotateX = 8;
    const maxRotateY = 8;
    
    // Используем более плавную функцию для расчета углов
    const rotateX = Math.max(-maxRotateX, Math.min(maxRotateX, (deltaY / (rect.height / 2)) * -maxRotateX));
    const rotateY = Math.max(-maxRotateY, Math.min(maxRotateY, (deltaX / (rect.width / 2)) * maxRotateY));
    
    // Добавляем небольшое увеличение при наведении
    const scale = 1.02;
    
    // Добавляем небольшой сдвиг для более реалистичного эффекта
    const translateZ = 10;
    
    return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(${translateZ}px)`;
  };

  // Генерация случайных частиц для эффекта
  const generateParticles = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className="absolute w-1 h-1 bg-white/30 rounded-full animate-ping"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
          animationDuration: `${1 + Math.random()}s`
        }}
      />
    ));
  };

  return (
    <div className={`min-h-screen ${currentTheme.background} relative overflow-hidden transition-all duration-500`}>
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-white rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-pulse opacity-50"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse opacity-30"></div>
      </div>

      {/* Spider web decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10,10 Q50,5 90,10 M10,20 Q50,15 90,20 M10,30 Q50,25 90,30" stroke="white" strokeWidth="0.1" fill="none"/>
          <path d="M10,40 Q50,35 90,40 M10,50 Q50,45 90,50 M10,60 Q50,55 90,60" stroke="white" strokeWidth="0.1" fill="none"/>
          <path d="M10,70 Q50,65 90,70 M10,80 Q50,75 90,80 M10,90 Q50,85 90,90" stroke="white" strokeWidth="0.1" fill="none"/>
        </svg>
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-black/30 backdrop-blur-sm rounded-lg p-2 border border-white/20">
          <div className="flex space-x-2">
            <button
              onClick={() => changeTheme('classic')}
              className={`p-2 rounded transition-all duration-300 ${
                theme === 'classic' 
                  ? 'bg-red-500/20 border border-red-500/50' 
                  : 'hover:bg-white/10'
              }`}
              title="Классический Человек-паук"
            >
              <img 
                src="/cls.png" 
                alt="Классический Человек-паук" 
                className="w-6 h-6"
              />
            </button>
            <button
              onClick={() => changeTheme('symbiote')}
              className={`p-2 rounded transition-all duration-300 ${
                theme === 'symbiote' 
                  ? 'bg-purple-500/20 border border-purple-500/50' 
                  : 'hover:bg-white/10'
              }`}
              title="Симбиот (Черный костюм)"
            >
              <img 
                src="/sym.png" 
                alt="Симбиот" 
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="text-center mb-16">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider">
              <span className={currentTheme.primary}>MAO</span>
              <span className={currentTheme.secondary}>FAO</span>
            </h1>
            <div className={`w-24 h-1 bg-gradient-to-r ${currentTheme.gradient} mx-auto mb-6`}></div>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {currentTheme.description}
            </p>
          </div>
        </header>

        {/* Main content */}
        <main className="space-y-20">
          {/* Commercial Projects Section */}
          <section className={`transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                <span className={currentTheme.primary}>Коммерческие</span> Проекты
              </h2>
              <p className="text-gray-300 text-lg">Мои работы для реальных клиентов</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((project) => (
                <div 
                  key={project} 
                  className="group relative perspective-1000"
                  onMouseEnter={() => setHoveredCard(project)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div 
                    id={`card-${project}`}
                    className={`${currentTheme.cardBg} backdrop-blur-sm rounded-xl p-6 border ${currentTheme.border} ${currentTheme.borderHover} hover:shadow-2xl relative overflow-hidden pokemon-card card-shadow glow-border`}
                    style={{
                      transform: cardTransforms[project] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)',
                      transformStyle: 'preserve-3d',
                      willChange: 'transform',
                      transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                    }}
                  >
                    {/* Частицы эффекта */}
                    {generateParticles()}
                    
                    {/* Энергетическое поле */}
                    <div className="energy-field"></div>
                    
                    {/* Магическое поле */}
                    <div className="magic-field"></div>
                    
                    {/* Эффект переливания */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    
                    {/* Блики */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 animate-pulse"></div>
                    
                    {/* Голографический эффект */}
                    <div className="holographic-effect"></div>
                    
                    <div className={`w-full h-48 bg-gradient-to-br ${theme === 'classic' ? 'from-red-900 to-blue-900' : 'from-gray-800 to-purple-900'} rounded-lg mb-4 flex items-center justify-center relative overflow-hidden floating-effect`}>
                      {/* Дополнительные эффекты для изображения */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-current/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      
                      <div className="text-center relative z-10">
                        <div className={`w-16 h-16 ${theme === 'classic' ? 'bg-red-500/20' : 'bg-purple-500/20'} rounded-full flex items-center justify-center mx-auto mb-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                          <svg className={`w-8 h-8 ${theme === 'classic' ? 'text-red-400' : 'text-purple-400'} transition-all duration-300 group-hover:scale-110`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-gray-400 text-sm transition-all duration-300 group-hover:text-white">Проект {project}</p>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">Название проекта {project}</h3>
                    <p className="text-gray-400 mb-4 transition-all duration-300 group-hover:text-gray-300">Описание коммерческого проекта с использованием современных технологий и лучших практик разработки.</p>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-3 py-1 ${theme === 'classic' ? 'bg-red-500/20 text-red-300' : 'bg-purple-500/20 text-purple-300'} rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md`}>React</span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">TypeScript</span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">Node.js</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pet Projects Section */}
          <section className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                <span className={currentTheme.secondary}>Пет</span> Проекты
              </h2>
              <p className="text-gray-300 text-lg">Мои эксперименты и увлечения</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((project) => (
                <div 
                  key={project} 
                  className="group relative perspective-1000"
                  onMouseEnter={() => setHoveredCard(project + 10)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div 
                    id={`card-${project + 10}`}
                    className={`${currentTheme.cardBg} backdrop-blur-sm rounded-xl p-6 border ${currentTheme.border} ${currentTheme.borderHover} hover:shadow-2xl relative overflow-hidden pokemon-card card-shadow glow-border`}
                    style={{
                      transform: cardTransforms[project + 10] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)',
                      transformStyle: 'preserve-3d',
                      willChange: 'transform',
                      transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                    }}
                  >
                    {/* Частицы эффекта */}
                    {generateParticles()}
                    
                    {/* Энергетическое поле */}
                    <div className="energy-field"></div>
                    
                    {/* Магическое поле */}
                    <div className="magic-field"></div>
                    
                    {/* Эффект переливания */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    
                    {/* Блики */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 animate-pulse"></div>
                    
                    {/* Голографический эффект */}
                    <div className="holographic-effect"></div>
                    
                    <div className={`w-full h-48 bg-gradient-to-br ${theme === 'classic' ? 'from-blue-900 to-purple-900' : 'from-gray-900 to-black'} rounded-lg mb-4 flex items-center justify-center relative overflow-hidden floating-effect`}>
                      {/* Дополнительные эффекты для изображения */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-current/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      
                      <div className="text-center relative z-10">
                        <div className={`w-16 h-16 ${theme === 'classic' ? 'bg-blue-500/20' : 'bg-gray-500/20'} rounded-full flex items-center justify-center mx-auto mb-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                          <svg className={`w-8 h-8 ${theme === 'classic' ? 'text-blue-400' : 'text-gray-400'} transition-all duration-300 group-hover:scale-110`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <p className="text-gray-400 text-sm transition-all duration-300 group-hover:text-white">Пет проект {project}</p>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">Название пет проекта {project}</h3>
                    <p className="text-gray-400 mb-4 transition-all duration-300 group-hover:text-gray-300">Описание личного проекта, созданного для изучения новых технологий и реализации интересных идей.</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">Vue.js</span>
                      <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">JavaScript</span>
                      <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">Three.js</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className={`transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center">
              <div className={`${currentTheme.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/10`}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Готов к <span className={currentTheme.primary}>новым</span> вызовам!
                </h2>
                <p className="text-gray-300 text-lg mb-6 max-w-2xl mx-auto">
                  Если у вас есть интересный проект или вы хотите обсудить возможности сотрудничества, 
                  давайте свяжемся и создадим что-то удивительное вместе!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className={`px-8 py-3 ${currentTheme.buttonPrimary} text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105`}>
                    Связаться со мной
                  </button>
                  <button className={`px-8 py-3 bg-transparent border-2 ${currentTheme.buttonSecondary} font-semibold rounded-lg transition-all duration-300 transform hover:scale-105`}>
                    Посмотреть резюме
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className={`text-center mt-20 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className={`w-16 h-1 bg-gradient-to-r ${currentTheme.gradient} mx-auto mb-6`}></div>
          <p className="text-gray-400">
            © 2024 Mao Fao. Создано с паучьей ловкостью и веб-магией 🕷️
          </p>
        </footer>
      </div>
    </div>
  );
}
