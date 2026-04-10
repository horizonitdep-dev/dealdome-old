"use client";

import { motion } from "framer-motion";

export function TypingIndicator() {
  return (
    <div className=" inline-block rounded-[20px] rounded-bl-[2px] bg-primary-10 px-3 py-1">
      <div className="flex h-[17px] items-center space-x-0.5">
        <span className="tracking-wider text-xs text-primary-70 font-medium mr-1">
          Typing
        </span>
        {[0, 0.2, 0.4].map((delay, index) => (
          <motion.span
            key={index}
            className="size-[4px] mt-1 rounded-full bg-primary-10"
            animate={{
              y: [0, -7, 0], // Moves up and down
              backgroundColor: ["#0335B4", "#4375F4", "#DBE5FE", "#0335B4"], // Color transition
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
