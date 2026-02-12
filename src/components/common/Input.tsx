import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = "",
  id,
  type = "text",
  ...props
}) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const [isFocused, setIsFocused] = useState(false);

  const value =
    props.value !== undefined ? props.value : (props.defaultValue ?? "");
  const hasValue = String(value).length > 0;

  const isActive = isFocused || hasValue;

  return (
    <div className={`relative mb-5 w-full ${className}`}>
      <motion.div
        className={`
          relative border rounded-md bg-transparent
        `}
        animate={{
          borderColor: error ? "#ff4d4f" : isFocused ? "#6C5CE7" : "#CBCBCB",
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative">
          <input
            id={inputId}
            type={type}
            className={`
              w-full h-[46px] px-3 text-[13px] font-medium text-text-primary bg-transparent border-none focus:outline-none placeholder-transparent
            `}
            placeholder={label}
            {...props}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
          />
          <motion.label
            htmlFor={inputId}
            className={`absolute left-3 pointer-events-none origin-top-left px-1 font-medium bg-white`}
            initial={false}
            animate={{
              y: isActive ? -10 : 13,
              scale: isActive ? 0.85 : 1,
              color: error ? "#ff4d4f" : isFocused ? "#6C5CE7" : "#888888",
              zIndex: isActive ? 10 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            style={{
              lineHeight: "1",
            }}
          >
            {label} {props.required && <span className="text-error">*</span>}
          </motion.label>
        </div>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            className="text-xs text-error mt-1 ml-1 font-medium"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
