import { ChevronLeft, ChevronRight, Send } from 'lucide-react'

interface NavButtonsProps {
  onPrev: () => void
  onNext: () => void
  onSubmit: () => void
  hasPrev: boolean
  isLast: boolean
}

/** 答题导航按钮（上一题 / 下一题 / 提交） */
function NavButtons({ onPrev, onNext, onSubmit, hasPrev, isLast }: NavButtonsProps) {
  return (
    <div className="mt-auto flex gap-3 pt-6">
      {hasPrev ? (
        <button
          onClick={onPrev}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl border border-voxly-border bg-voxly-card px-6 text-base font-medium text-voxly-text transition-all duration-200 hover:border-voxly-text-dim active:scale-[0.98]"
        >
          <ChevronLeft className="h-5 w-5" />
          上一题
        </button>
      ) : (
        <div className="flex-1" />
      )}

      {isLast ? (
        <button
          onClick={onSubmit}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-voxly-success px-6 text-base font-semibold text-white shadow-lg shadow-voxly-success/20 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
        >
          <Send className="h-5 w-5" />
          提交答案
        </button>
      ) : (
        <button
          onClick={onNext}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-voxly-accent px-6 text-base font-semibold text-white shadow-lg shadow-voxly-accent/20 transition-all duration-200 hover:bg-voxly-accent-hover active:scale-[0.98]"
        >
          下一题
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

export default NavButtons
