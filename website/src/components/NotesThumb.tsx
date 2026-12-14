import { FileText } from "lucide-react";

/**
 * 16:9 tile for a lesson whose video is not uploaded yet but whose notes are:
 * the same size as VideoThumb, so the lesson list lines up, and it tells the
 * student at a glance that the PDF notes are ready.
 */
export default function NotesThumb({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`relative flex aspect-video flex-shrink-0 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-lg border border-saffron-400/40 bg-saffron-400/10 text-saffron-300 ${className}`}
    >
      <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
      <span className="text-[9px] font-bold uppercase leading-tight tracking-wide sm:text-[10px]">Notes ready</span>
      {label && <span className="text-[9px] leading-tight text-graphite-300 sm:text-[10px]">{label}</span>}
    </div>
  );
}
