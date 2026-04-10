import React from "react";
import ReactDOM from "react-dom";
import { Loader2 } from "lucide-react"; // Or use any loader icon
import { motion, AnimatePresence } from "framer-motion";

interface AdPostingPortalProps {
  isOpen: boolean;
}

export const AdPostingPortal: React.FC<AdPostingPortalProps> = ({ isOpen }) => {
  if (typeof window === "undefined") return null;

  return ReactDOM.createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 bg-opacity-50 backdrop-blur-sm"
        >
          <div className="flex flex-col items-center gap-4 rounded-lg bg-white px-6 py-4 shadow-xl">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <p className="text-center text-lg font-semibold text-gray-800">
              Your ad is being posted…
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
