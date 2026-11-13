// src/components/UI/Container.tsx
import React from "react";

const Container = ({ children }: { children: React.ReactNode }) => {
  return <div className="w-full pt-16 px-6 flex-grow">{children}</div>;
};

export default Container;
