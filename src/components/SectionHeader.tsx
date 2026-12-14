import React from 'react';

interface SectionHeaderProps {
  sceneNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sceneNumber,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <div
      className={`mb-8 border-b border-[#941522]/15 pb-5 ${
        align === 'center' ? 'text-center' : 'text-left'
      }`}
    >
      <div className="section-kicker mb-2">
        {sceneNumber} · {eyebrow}
      </div>
      <h2 className="section-title text-3xl sm:text-5xl">{title}</h2>
      <p
        className={`mt-2 text-sm leading-relaxed text-[#4f252a] sm:text-base ${
          align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
};
