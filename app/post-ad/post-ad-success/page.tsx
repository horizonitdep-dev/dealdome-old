"use client";
import React, { useEffect, useRef } from "react";
import { CheckCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Confetti, ConfettiRef } from "@/components/magicui/confetti";
import { motion } from "framer-motion";
import Link from "next/link";

const SuccessPage = () => {
  const confettiRef = useRef<ConfettiRef>(null);
  useEffect(() => {
    if (confettiRef.current) {
      confettiRef.current.fire();
    }
  }, []);

  return (
    <div className="h-[300px] max-w-fit mx-auto flex flex-col gap-3 justify-center">
      {/* Animated CheckCircle Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-primary p-space-3 rounded-full w-fit mx-auto"
      >
        <CheckCircle size={35} className="text-white" />
      </motion.div>

      {/* Animated Heading */}
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center text-h2 font-medium tracking-wide"
      >
        Amazing !
      </motion.h2>

      {/* Animated Subheading */}
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-center text-[20px] font-semibold"
      >
        Congratulations, your ad has been posted.
      </motion.h2>

      {/* Separator */}
      <Separator className="my-5" />

      {/* Animated Buttons */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex gap-4 justify-center relative z-50"
      >
        <Link href={"/"}>
          <Button className="font-semibold" variant={"default"}>
            Go to Home
          </Button>
        </Link>
        <Link href={"/post-ad"}>
          <Button className="font-semibold" variant={"outline"}>
            Post Again
          </Button>
        </Link>
      </motion.div>

      {/* Confetti */}
      <Confetti
        ref={confettiRef}
        className="absolute left-0 top-0 z-0 size-full"
      />
    </div>
  );
};

export default SuccessPage;
