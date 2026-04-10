import { Search } from "lucide-react";

export function AdsNotFoundCard() {
  return (
    <div className="h-full border-0 max-w-2xl mx-auto">
      <div className="text-center pb-4">
        <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
          <Search className="h-6 w-6 text-orange-600" />
        </div>
        <h2 className="text-xl text-slate-800">Ads Not Found</h2>
        <p className="text-slate-600">
          The advertisement you&apos;re looking for doesn&apos;t exist or has
          been removed.
        </p>
      </div>
    </div>
  );
}
