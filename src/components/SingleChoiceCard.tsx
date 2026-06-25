import type { Question, Option } from '../types/survey'

interface SingleChoiceCardProps {
  question: Question
  selected: string | undefined
  onSelect: (optionId: string) => void
}

/** 单选题 - 卡片式 radio group */
function SingleChoiceCard({ question, selected, onSelect }: SingleChoiceCardProps) {
  return (
    <div className="animate-slide-up">
      <h2 className="mb-6 text-xl font-bold leading-snug text-white">
        {question.title}
      </h2>
      <div className="flex flex-col gap-3">
        {(question.options as Option[])
          .sort((a, b) => a.order - b.order)
          .map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`flex min-h-[56px] w-full items-center gap-4 rounded-xl border-2 px-5 text-left text-base font-medium transition-all duration-200 active:scale-[0.98] ${
                selected === opt.id
                  ? 'border-voxly-accent bg-voxly-accent/10 text-white shadow-lg shadow-voxly-accent/10'
                  : 'border-voxly-border bg-voxly-card text-voxly-text hover:border-voxly-text-dim'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
                  selected === opt.id
                    ? 'border-voxly-accent bg-voxly-accent text-white'
                    : 'border-voxly-text-dim bg-transparent text-transparent'
                }`}
              >
                {selected === opt.id ? '✓' : ''}
              </span>
              <span className="flex-1">{opt.text}</span>
            </button>
          ))}
      </div>
    </div>
  )
}

export default SingleChoiceCard
