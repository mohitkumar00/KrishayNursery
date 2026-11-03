import Link from "next/link";
import { ArrowLeft, Sprout } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md space-y-5 bg-white p-10 rounded-[32px] border border-stone-200 shadow-card">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
          <Sprout className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-bold text-stone-900">Specimen Not Found</h2>
          <p className="text-xs text-stone-500">
            The botanical page or specimen you requested does not exist or has been relocated in our nursery grounds.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-950 text-[#FAF7F2] text-xs font-semibold hover:bg-emerald-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Krishav Sanctuary</span>
        </Link>
      </div>
    </div>
  );
}
