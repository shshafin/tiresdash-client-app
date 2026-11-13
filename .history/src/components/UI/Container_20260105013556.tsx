// src/components/UI/Container.tsx
import React from "react";

const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    // max-w-7xl সরিয়ে max-w-full অথবা 100% উইডথ দিচ্ছি
    <div className="w-full pt-16 px-6 flex-grow">{children}</div>
  );
};

export default Container;
