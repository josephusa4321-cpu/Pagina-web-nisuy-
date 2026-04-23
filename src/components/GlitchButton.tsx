import React from 'react';

interface GlitchButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const GlitchButton: React.FC<GlitchButtonProps> = ({ children, onClick, className }) => {
  return (
    <div className={`button-wrapper ${className || ''}`}>
      <button className="spiderverse-button" onClick={onClick}>
        {children}
        <div className="glitch-layers">
          <div className="glitch-layer layer-1">{children}</div>
          <div className="glitch-layer layer-2">{children}</div>
        </div>
        <div className="noise"></div>
        <div className="glitch-slice"></div>
      </button>
    </div>
  );
};
