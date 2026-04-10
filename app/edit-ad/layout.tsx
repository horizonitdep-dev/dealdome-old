import { Separator } from "@/components/ui/separator";
import { AdCreationProvider } from "@/contexts/ad-flow-context";
import { EditAdProvider } from "@/contexts/edit-ad";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AdCreationProvider>
      <EditAdProvider>
        <main>
          <Separator />
          <div className="container max-w-[1280px] mx-auto">{children}</div>
        </main>
      </EditAdProvider>
    </AdCreationProvider>
  );
};

export default layout;
