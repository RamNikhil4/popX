import React from "react";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  hasHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  className = "",
  hasHeader = false,
}) => {
  return (
    <div
      className={`
      w-full max-w-[375px] mx-auto min-h-screen bg-white shadow-2xl relative flex flex-col
      ${hasHeader ? "pt-4" : "p-8"}
      ${className}
    `}
    >
      {children}
    </div>
  );
};
