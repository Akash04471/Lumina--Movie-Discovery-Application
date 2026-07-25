import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`max-w-[1200px] mx-auto w-full px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center text-center ${className}`}
    >
      {children}
    </div>
  );
}
