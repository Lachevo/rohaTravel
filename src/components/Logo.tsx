import React from 'react';
import Image from 'next/image';

interface LogoProps {
  variant?: 'light' | 'dark' | 'full' | 'icon';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function Logo({
  variant = 'full',
  className = '',
  size = 'md',
}: LogoProps) {
  const sizeMap = {
    sm:  { width: 80,  height: 80,  containerClass: 'h-16 w-16'  },
    md:  { width: 110, height: 110, containerClass: 'h-24 w-24'  },
    lg:  { width: 140, height: 140, containerClass: 'h-32 w-32'  },
    xl:  { width: 180, height: 180, containerClass: 'h-40 w-40'  },
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const logoSrc = variant === 'icon' ? '/logo.png' : '/full-logo.png';

  return (
    <div className={`inline-flex items-center transition-all duration-500 ${className} group`}>
      <div
        className={`${currentSize.containerClass} rounded-full overflow-hidden transition-all duration-500 group-hover:scale-105`}
        style={{ backgroundColor: '#2C4257' }}
      >
        <Image
          src={logoSrc}
          alt="Roha Travel"
          width={currentSize.width}
          height={currentSize.height}
          className="w-full h-full object-cover scale-[1.1]"
          priority
        />
      </div>
    </div>
  );
}

