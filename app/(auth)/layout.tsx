import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <main className="container max-w-[1280px] mx-auto">{children}</main>;
};

export default layout;
