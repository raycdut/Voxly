import { CheckCircle, XCircle } from 'lucide-react'
import type { Survey, QuizResult } from '../types/survey'

interface QuestionReviewListProps {
  survey: Survey
  result: QuizResult
}

/** 题目回顾列表 */
function QuestionReviewList({ survey, result }: QuestionReviewListProps) {
  const getQuestion = (id: string) => survey.questions.find((q) => q.id === id)

  /** 格式化答案用于展示 */
  const formatAnswer = (answer: string | string[] | number[] | undefined): string => {
    if (answer === undefined || answer === '') return '未作答'
    if (Array.isArray(answer)) return answer.join(', ')
    return String(answer)
  }

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lg font-bold text-white">题目回顾</h3>
      {result.results.map((r, i) => {
        const q = getQuestion(r.questionId)
        return (
          <div
            key={r.questionId}
            className={`animate-fade-in rounded-xl border p-4 ${
              r.correct
                ? 'border-voxly-success/30 bg-voxly-success/5'
                : 'border-voxly-error/30 bg-voxly-error/5'
            }`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <span className="flex-1 text-sm font-medium text-white">
                {i + 1}. {q?.title ?? ''}
              </span>
              {r.correct ? (
                <CheckCircle className="h-5 w-5 shrink-0 text-voxly-success" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-voxly-error" />
              )}
            </div>

            <div className="space-y-1 text-sm">
              <p className="text-voxly-text-dim">
                你的答案：
                <span className={r.correct ? 'text-voxly-success' : 'text-voxly-error'}>
                  {formatAnswer(r.userAnswer)}
                </span>
              </p>
              {!r.correct && (
                <p className="text-voxly-text-dim">
                  正确答案：
                  <span className="text-voxly-success">{formatAnswer(r.correctAnswer)}</span>
                </p>
              )}
              <p className="text-voxly-text-dim">
                得分：<span className="font-medium text-voxly-accent">{r.earned}</span> / {r.points}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default QuestionReviewList
