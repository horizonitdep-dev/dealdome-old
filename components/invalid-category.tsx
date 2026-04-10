import { Tag } from "lucide-react";

export function InvalidCategoryCard() {
  return (
    <div className="flex flex-col justify-center items-center h-[450px]">
      <div className="text-center pb-4">
        <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <Tag className="h-6 w-6 text-red-600" />
        </div>
        <div className="text-xl text-slate-800">Invalid Category</div>
        <div className="text-slate-600">
          The category you&apos;re trying to access doesn&apos;t exist or is no
          longer available.
        </div>
      </div>
      <div className="space-y-4"></div>
    </div>
  );
}
