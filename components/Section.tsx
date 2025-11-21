import React, { ReactNode } from 'react';

interface SectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}

const Section: React.FC<SectionProps> = ({ title, children, className = "", id }) => {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-tight text-gray-900 relative inline-block">
            {title}
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-indigo-600 rounded-full"></span>
          </h2>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;