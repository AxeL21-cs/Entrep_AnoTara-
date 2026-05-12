export function StatusBar() {
  return (
    <div className="relative z-20 flex h-11 items-center justify-between px-7 pt-2 text-[12px] font-extrabold text-ust-black">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-3 rounded-[2px] border-2 border-ust-black/80" />
        <span className="h-2.5 w-3 rounded-[2px] bg-ust-black/80" />
        <span className="h-2.5 w-5 rounded-[3px] border-2 border-ust-black/80 p-[1px]">
          <span className="block h-full w-3 rounded-[1px] bg-ust-black" />
        </span>
      </div>
    </div>
  )
}
