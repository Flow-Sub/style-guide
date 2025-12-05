import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'submit';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyle = "px-8 py-3 rounded transition-all duration-300 font-heading font-semibold text-sm tracking-wide shadow-sm hover:shadow-md active:scale-95";
  
  const variants = {
    primary: "bg-pgi-gold text-white hover:bg-[#bfa052]", // Golden Accent
    secondary: "bg-pgi-clay text-white hover:bg-[#856042]", // Clay Brown
    submit: "bg-pgi-teal text-white hover:bg-[#188f8f]", // Primary Teal
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;