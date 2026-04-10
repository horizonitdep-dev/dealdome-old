// import { Separator } from "@/components/ui/separator";
// import { ChatProvider } from "@/contexts/chat-wrapper";
import { Separator } from "@/components/ui/separator";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) =>
  // { children }: { children: React.ReactNode }

  {
    return (
      <main className="container max-w-[1280px] mx-auto">
        <Separator />
        {children}
      </main>
      // <div>chat</div>
    );
  };

export default layout;
