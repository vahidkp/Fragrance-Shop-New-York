export function ScentTag({ note }: { note: string }) {
  return (
    <span className="font-note italic text-[11px] text-lav-700 bg-lav-50 border border-lav-100 px-2.5 py-0.5 rounded-full">
      {note}
    </span>
  )
}
