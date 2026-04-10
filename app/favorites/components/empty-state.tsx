import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Heart className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No favorites yet
      </h3>
      <p className="text-gray-600 text-center mb-6 max-w-sm">
        Start browsing and save items you love to see them here
      </p>
      <Button asChild>
        <Link href="/">Browse Items</Link>
      </Button>
    </div>
  );
}
