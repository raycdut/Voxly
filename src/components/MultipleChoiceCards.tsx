import type { Question, Option } from '../types/survey'

interface MultipleChoiceCardsProps {
  question: Question
  selected: string[]
  onToggle: (optionId: string) => void
}

/** 多选题 - 卡片式 checkbox group */
function MultipleChoiceCards({ question, selected, onToggle }: MultipleChoiceCardsProps) {
  return (
    <div className="animate-slide-up">
      <h2 className="mb-2 text-xl font-bold leading-snug text-white">
        {question.title}
      </h2>
      <p className="mb-4 text-sm text-voxly-text-dim">（可多选）</p>
      <div className="flex flex-col gap-3">
        {(question.options as Option[])
          .sort((a, b) => a.order - b.order)
          .map((opt) => {
            const isSelected = selected.includes(opt.id)
            return (
              <button
                key={opt.id}
                onClick={() => onToggle(opt.id)}
                className={`flex min-h-[56px] w-full items-center gap-4 rounded-xl border-2 px-5 text-left text-base font-medium transition-all duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'border-voxly-accent bg-voxly-accent/10 text-white shadow-lg shadow-voxly-accent/10'
                    : 'border-voxly-border bg-voxly-card text-voxly-text hover:border-voxly-text-dim'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-sm font-bold transition-colors ${
                    isSelected
                      ? 'border-voxly-accent bg-voxly-accent text-white'
                      : 'border-voxly-text-dim bg-transparent'
                  }`}
                >
                  {isSelected ? '✓' : ''}
                </span>
                <span className="flex-1">{opt.text}</span>
              </button>
            )
          })}
      </div>
    </div>
  )
}

export default MultipleChoiceCards
