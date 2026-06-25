import type { Survey, QuestionResult } from '../types/survey'

/** 对单题评分 */
function scoreQuestion(
  question: Survey['questions'][number],
  userAnswer: unknown
): QuestionResult {
  const points = Math.max(0, question.points)
  const ua = (userAnswer ?? '') as string | string[] | number[]

  switch (question.type) {
    case 'single': {
      const correct = String(question.correctAnswer) === String(userAnswer)
      return { questionId: question.id, earned: correct ? points : 0, correct, userAnswer: ua, correctAnswer: question.correctAnswer, points }
    }

    case 'multiple': {
      const correctArr = (question.correctAnswer as string[]) ?? []
      const userArr = (Array.isArray(userAnswer) ? userAnswer : []) as string[]
      const correct =
        correctArr.length === userArr.length &&
        correctArr.every((id) => userArr.includes(id))
      return { questionId: question.id, earned: correct ? points : 0, correct, userAnswer: ua, correctAnswer: question.correctAnswer, points }
    }

    case 'drag-select': {
      const cArr = (question.correctAnswer as string[]) ?? []
      const uArr = (Array.isArray(userAnswer) ? userAnswer : []) as string[]
      if (cArr.length === 0) {
        return { questionId: question.id, earned: 0, correct: false, userAnswer: ua, correctAnswer: question.correctAnswer, points }
      }
      const correctCount = cArr.filter((id, i) => id === uArr[i]).length
      const earned = Math.round((correctCount / cArr.length) * points)
      return { questionId: question.id, earned, correct: correctCount === cArr.length, userAnswer: ua, correctAnswer: question.correctAnswer, points }
    }

    case 'grid-sort': {
      const cArr = (question.correctAnswer as number[]) ?? []
      const uArr = (Array.isArray(userAnswer) ? userAnswer : []) as number[]
      const denom = Math.max(cArr.length, 1)
      const correctCount = cArr.filter((val, i) => val === uArr[i]).length
      const earned = Math.round((correctCount / denom) * points)
      return { questionId: question.id, earned, correct: correctCount === cArr.length, userAnswer: ua, correctAnswer: question.correctAnswer, points }
    }

    default: {
      console.warn(`[Voxly] 未知题型: ${(question as any).type}，返回 0 分`)
      return { questionId: question.id, earned: 0, correct: false, userAnswer: ua, correctAnswer: question.correctAnswer, points }
    }
  }
}

/** 对整份答卷评分 */
export function gradeQuiz(survey: Survey, answers: Record<string, unknown>): {
  results: QuestionResult[]
  total: number
  earned: number
} {
  const results = survey.questions.map((q) =>
    scoreQuestion(q, answers[q.id])
  )
  const total = survey.questions.reduce((sum, q) => sum + Math.max(0, q.points), 0)
  const earned = results.reduce((sum, r) => sum + r.earned, 0)
  return { results, total, earned }
}
