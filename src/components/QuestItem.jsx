// Quest-log timeline entry: glowing node + fading connector line.
export default function QuestItem({ quest, isLast = false }) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-neon bg-panel shadow-[0_0_8px_rgba(61,245,140,0.5)]" />
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-neon/40 to-neon/8" />
        )}
      </div>
      <div className="flex flex-col gap-1.5 pb-8">
        <div className="font-mono text-xs tracking-[1px] text-dim">{quest.years}</div>
        <div className="font-display text-xl text-heading">
          {quest.title} <span className="text-base text-neon">@ {quest.org}</span>
        </div>
        <div className="text-sm text-muted">{quest.desc}</div>
      </div>
    </div>
  )
}
