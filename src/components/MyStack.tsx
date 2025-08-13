import React, { useState, useRef, useEffect } from 'react';


interface MyStackProps {
  currentTheme: Record<string, string>;
  theme: string;
}

const stack = [
  {
    name: 'React',
    colorClass: 'text-blue-400',
    sub: [
      { name: 'React Hook Form', colorClass: 'text-blue-300' },
      { name: 'Tanstack', colorClass: 'text-blue-200' },
      { name: 'framer-motion', colorClass: 'text-pink-300' },
      { name: 'Redux', colorClass: 'text-purple-300' },
      { name: 'zod', colorClass: 'text-green-300' },
      { name: 'zustand', colorClass: 'text-yellow-300' },
    ],
  },
  {
    name: 'Webpack',
    colorClass: 'text-green-500',
    sub: [
      { name: 'Vite', colorClass: 'text-green-300' },
      { name: 'Module Federation', colorClass: 'text-orange-300' },
    ],
  },
  {
    name: 'Next.js',
    colorClass: 'text-gray-200',
    sub: [
      { name: 'SEO', colorClass: 'text-yellow-200' },
      { name: 'SSR', colorClass: 'text-blue-200' },
      { name: 'Metadata', colorClass: 'text-gray-400' },
    ],
  },
  {
    name: 'Tailwind CSS',
    colorClass: 'text-cyan-300',
    sub: [
      { name: 'Ant Design', colorClass: 'text-blue-200' },
      { name: 'shadcn/ui', colorClass: 'text-pink-200' },
      { name: 'Mantine', colorClass: 'text-purple-200' },
      { name: 'CSS', colorClass: 'text-blue-100' },
      { name: 'Sass', colorClass: 'text-pink-100' },
    ],
  },
  {
    name: 'Python',
    colorClass: 'text-blue-500',
    sub: [
      { name: 'ML', colorClass: 'text-green-200' },
    ],
  },
  {
    name: 'Node.js',
    colorClass: 'text-green-400',
    sub: [
      { name: 'npm', colorClass: 'text-red-200' },
    ],
  },
  {
    name: 'Git',
    colorClass: 'text-orange-400',
    sub: [
      { name: 'CI/CD', colorClass: 'text-yellow-300' },
      { name: 'Dockerfile', colorClass: 'text-blue-200' },
    ],
  },
];

export const MyStack: React.FC<MyStackProps> = ({ currentTheme, theme }) => {
  const [open, setOpen] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleToggle = (name: string) => {
    setOpen((prev) => (prev === name ? null : name));
  };

  // Закрытие подменю при клике вне
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  // SVG паутинка с glow-эффектом, цвет зависит от темы
  const spiderWebSVG = encodeURIComponent(`
    <svg width='100%' height='100%' viewBox='0 0 600 400' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <g filter='url(#glow)'>
        <circle cx='300' cy='200' r='180' stroke='white' stroke-width='1.5' opacity='0.5'/>
        <circle cx='300' cy='200' r='120' stroke='white' stroke-width='1.2' opacity='0.4'/>
        <circle cx='300' cy='200' r='60' stroke='white' stroke-width='1' opacity='0.3'/>
        <path d='M300 20V380' stroke='white' stroke-width='1.2' opacity='0.4'/>
        <path d='M20 200H580' stroke='white' stroke-width='1.2' opacity='0.4'/>
        <path d='M90 90L510 310' stroke='white' stroke-width='1.2' opacity='0.3'/>
        <path d='M510 90L90 310' stroke='white' stroke-width='1.2' opacity='0.3'/>
      </g>
      <defs>
        <filter id='glow' x='-50%' y='-50%' width='200%' height='200%'>
          <feGaussianBlur stdDeviation='6' result='coloredBlur'/>
          <feMerge>
            <feMergeNode in='coloredBlur'/>
            <feMergeNode in='SourceGraphic'/>
          </feMerge>
        </filter>
      </defs>
    </svg>
  `);

  // Цвет свечения и прозрачность под тему
  const webBg = theme === 'classic'
    ? `url("data:image/svg+xml,${spiderWebSVG}") center/cover no-repeat, none`
    : `url("data:image/svg+xml,${spiderWebSVG}") center/cover no-repeat, none`;

  return (
    <section
      className={`transition-all duration-1000 delay-200 opacity-100 translate-y-0 mb-20 ${currentTheme.cardBg} rounded-2xl p-8 border border-white/10`}
      style={{ background: webBg, position: 'relative', backgroundBlendMode: 'lighter' }}
      ref={containerRef}
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          <span className={currentTheme.primary}>Мой</span> Стэк
        </h2>
        <p className="text-gray-300 text-lg">Технологии, которые я использую</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {stack.map((item) => (
          <div key={item.name} className="flex flex-col items-center min-w-[120px]">
            <div className="w-12 h-12 mb-2 flex items-center justify-center rounded-full bg-white/10 border border-white/20 shadow-inner">
              {/* PNG ICON HERE */}
              {item.name === 'React' && (
                <img src="/react.png" alt="React" className="w-10 h-10" />
              )}
              {item.name === 'Webpack' && (
                <img src="/web.png" alt="Webpack" className="w-10 h-10" />
              )}
              {item.name === 'Next.js' && (
                <img src="/nex.png" alt="Next.js" className="w-10 h-10" />
              )}
              {item.name === 'Tailwind CSS' && (
                <img src="/tal.png" alt="Tailwind CSS" className="w-10 h-10" />
              )}
              {item.name === 'Python' && (
                <img src="/pyt.png" alt="Python" className="w-10 h-10" />
              )}
              {item.name === 'Node.js' && (
                <img src="/node.png" alt="Node.js" className="w-10 h-10" />
              )}
              {item.name === 'Git' && (
                <img src="/git.png" alt="Git" className="w-10 h-10" />
              )}
            </div>
            <button
              type="button"
              onClick={() => handleToggle(item.name)}
              className={`group px-5 py-2 ${theme === 'classic' ? 'bg-white/10' : 'bg-white/5'} rounded-full text-lg font-semibold shadow-md backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-105 hover:bg-white/20 ${item.colorClass} flex items-center gap-2`}
            >
              {item.name}
              <span className={`ml-2 transition-transform duration-300 ${open === item.name ? 'rotate-180' : 'rotate-0'}`}>
                {/* ▼ стрелка-иконка */}
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
            {item.sub && (
              <div
                className={`w-full flex flex-col items-center gap-2 transition-all duration-500 ease-in-out overflow-hidden
                  ${open === item.name ? 'max-h-96 opacity-100 scale-100 pointer-events-auto mt-2' : 'max-h-0 opacity-0 scale-95 pointer-events-none'}
                `}
                style={{ minWidth: '200px' }}
              >
                <div className="bg-white/30 backdrop-blur-xl rounded-xl p-3 shadow-2xl border border-white/10 flex flex-col gap-2 transition-all duration-500">
                  {item.sub.map((sub) => (
                    <span key={sub.name} className={`px-3 py-1 bg-white/10 rounded-full text-base font-medium ${sub.colorClass} hover:bg-white/20 transition-colors duration-200 cursor-pointer`}>{sub.name}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
