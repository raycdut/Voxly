import type { Question } from '../types/survey'
import SingleChoiceCard from './SingleChoiceCard'
import MultipleChoiceCards from './MultipleChoiceCards'
import DragSelectCard from './DragSelectCard'
import GridSortCard from './GridSortCard'

interface QuestionRendererProps {
  question: Question
  answer: string | string[] | number[] | undefined
  onAnswer: (answer: string | string[] | number[]) => void
}

/** 根据题型渲染对应答题组件 */
function QuestionRenderer({ question, answer, onAnswer }: QuestionRendererProps) {
  switch (question.type) {
    case 'single':
      return (
        <SingleChoiceCard
          question={question}
          selected={answer as string | undefined}
          onSelect={(val) => onAnswer(val)}
        />
      )

    case 'multiple':
      return (
        <MultipleChoiceCards
          question={question}
          selected={(answer as string[]) ?? []}
          onToggle={(optId) => {
            const current = (answer as string[]) ?? []
            const next = current.includes(optId)
              ? current.filter((id) => id !== optId)
              : [...current, optId]
            onAnswer(next)
          }}
        />
      )

    case 'drag-select':
      return (
        <DragSelectCard
          question={question}
          value={(answer as string[]) ?? []}
          onChange={(val) => onAnswer(val)}
        />
      )

    case 'grid-sort':
      return (
        <GridSortCard
          question={question}
          value={(answer as number[]) ?? []}
          onChange={(val) => onAnswer(val)}
        />
      )

    default:
      return <p className="text-voxly-text-dim">不支持的题型</p>
  }
}

export default QuestionRenderer
