import React from "react";

const SIZE_CLASSES = {
  
  sm: 'loader-sm',
  md: 'loader-md', 
  lg: 'loader-lg'
};

const Loader = ({ size = 'md', variant = 'inline', label = 'Loading...' }) => {
  
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md
  
  const spinnerContent = (
    <>
      <div className={`loader-spinner ${sizeClass}`} />
      {label && <span className="loader-label">{label}</span>}
    </>
  );

  return variant === 'overlay' 
    ? <div className="loader-overlay">{spinnerContent}</div>
    : <div className="loader-inline">{spinnerContent}</div>;
}

export default React.memo(Loader);
