'use client';

import React, { memo, useMemo } from 'react';
import AppIcon from './AppIcon';
import AppImage from './AppImage';

interface AppLogoProps {
  src?: string; // Optional custom image source
  iconName?: string; // Optional icon name
  size?: number; // Height/size in pixels
  variant?: 'full' | 'mark'; // Horizontal lockup or square architectural mark
  tone?: 'dark' | 'light'; // 'dark' for light backgrounds, 'light' for dark backgrounds
  className?: string; // Additional classes
  onClick?: () => void; // Click handler
}

function BrzEmblemSvg({ size, tone }: { size: number; tone: 'dark' | 'light' }) {
  const frameFill = tone === 'light' ? '#0F4C75' : '#1B262C';
  const leftFacet = tone === 'light' ? '#0F4C75' : '#0F4C75';
  const rightFacet = tone === 'light' ? '#1B262C' : '#1B262C';
  const strokeColor = tone === 'light' ? '#BBE1FA' : 'none';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
      aria-hidden="true"
    >
      <g transform="translate(4, 4)">
        <path
          d="M28 2L52 15.5V42.5L28 56L4 42.5V15.5L28 2Z"
          fill={frameFill}
          stroke={strokeColor}
          strokeWidth={tone === 'light' ? 2 : 0}
        />
        <path d="M28 6L8 17.5V40.5L28 52V6Z" fill={leftFacet} />
        <path d="M28 6L48 17.5V40.5L28 52V6Z" fill={rightFacet} fillOpacity={tone === 'light' ? 0.5 : 1} />
        {/* Stylized structural B / truss */}
        <path
          d="M16 17.5H29.5C34.2 17.5 37.5 20.1 37.5 24C37.5 26.4 36 28.2 33.7 29C36.6 29.8 38.5 32 38.5 35C38.5 39.2 34.8 42 29.8 42H16V17.5Z"
          fill="#3282B8"
        />
        <path
          d="M21.5 22V27.2H28.8C30.8 27.2 32 26.2 32 24.6C32 23 30.8 22 28.8 22H21.5Z"
          fill="#BBE1FA"
        />
        <path
          d="M21.5 31.4V37.3H29.3C31.5 37.3 32.9 36.2 32.9 34.3C32.9 32.5 31.5 31.4 29.3 31.4H21.5Z"
          fill="#FFFFFF"
        />
        {/* Architectural roof chevron */}
        <path d="M28 2L52 15.5L47.8 17.9L28 6.8L8.2 17.9L4 15.5L28 2Z" fill="#BBE1FA" />
      </g>
    </svg>
  );
}

const AppLogo = memo(function AppLogo({
  src,
  iconName,
  size = 44,
  variant = 'full',
  tone = 'dark',
  className = '',
  onClick,
}: AppLogoProps) {
  const containerClassName = useMemo(() => {
    const classes = ['inline-flex items-center gap-2.5 select-none'];
    if (onClick) classes.push('cursor-pointer hover:opacity-85 transition-opacity');
    if (className) classes.push(className);
    return classes.join(' ');
  }, [onClick, className]);

  if (src) {
    return (
      <div className={containerClassName} onClick={onClick}>
        <AppImage
          src={src}
          alt="BRZ Constructions Logo"
          width={size}
          height={size}
          className="flex-shrink-0 object-contain"
          priority={true}
          unoptimized={src.endsWith('.svg')}
        />
      </div>
    );
  }

  if (iconName) {
    return (
      <div className={containerClassName} onClick={onClick}>
        <AppIcon name={iconName} size={size} className="flex-shrink-0" />
      </div>
    );
  }

  if (variant === 'mark') {
    return (
      <div className={containerClassName} onClick={onClick} aria-label="BRZ Constructions">
        <BrzEmblemSvg size={size} tone={tone} />
      </div>
    );
  }

  const titleColor = tone === 'light' ? 'text-white' : 'text-[#1B262C]';
  const subtitleColor = tone === 'light' ? 'text-[#BBE1FA]' : 'text-[#0F4C75]';
  const barColor = tone === 'light' ? 'bg-[#BBE1FA]' : 'bg-[#3282B8]';

  return (
    <div className={containerClassName} onClick={onClick} aria-label="BRZ Constructions">
      <BrzEmblemSvg size={size} tone={tone} />
      <div className="flex flex-col leading-none">
        <span className={`text-xl sm:text-2xl font-extrabold tracking-[0.12em] ${titleColor}`}>
          BRZ
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`w-3.5 h-[2px] rounded-full ${barColor}`} />
          <span className={`text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase ${subtitleColor}`}>
            Constructions
          </span>
        </div>
      </div>
    </div>
  );
});

export default AppLogo;
