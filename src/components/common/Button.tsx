import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  fullWidth = false,
  className = "",
  children,
  disabled,
  ...props
}) => {
  const baseClasses =
    "rounded-md py-3 px-6 text-base font-medium transition-colors duration-300 flex justify-center items-center outline-none disabled:opacity-70 disabled:cursor-not-allowed focus:ring-2 focus:ring-offset-2";

  const variantClasses = {
    primary:
      "bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg focus:ring-primary",
    secondary:
      "bg-secondary text-text-primary border border-transparent hover:bg-secondary-hover focus:ring-secondary-hover",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.01 }}
      className={`
        ${baseClasses}
        ${disabled ? "bg-[#CBCBCB] text-white cursor-not-allowed" : variantClasses[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};
