import React from 'react';

export const GridGuide: React.FC = () => {
  return (
    <div className="grid-guide hidden md:flex" aria-hidden="true">
      {Array.from({ length: 13 }).map((_, index) => (
        <div key={index} className="grid-line" />
      ))}
    </div>
  );
};
