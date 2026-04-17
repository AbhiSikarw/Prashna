import React from 'react';

const Button = ({ children, onClick, disabled = false, variant = 'primary', className = '' }) => {
  const baseStyles = 'px-6 py-2 rounded-md font-semibold text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900';
  
  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500',
    secondary: 'bg-zinc-600 hover:bg-zinc-700 focus:ring-zinc-500',
    danger: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
  };
  
  const disabledStyles = 'disabled:bg-zinc-500 disabled:cursor-not-allowed';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;