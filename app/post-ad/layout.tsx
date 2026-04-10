import { Separator } from "@/components/ui/separator";
import { AdCreationProvider } from "@/contexts/ad-flow-context";
import { PostAdProvider } from "@/contexts/post-ad";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AdCreationProvider>
      <PostAdProvider>
        <main>
          <Separator />
          <div className="container max-w-[1280px] mx-auto">{children}</div>
        </main>
      </PostAdProvider>
    </AdCreationProvider>
  );
};

export default layout;
