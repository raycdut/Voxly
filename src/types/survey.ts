/** 选项 */
export interface Option {
  id: string
  text: string
  order: number
}

/** 题目类型 */
export type QuestionType = 'single' | 'multiple' | 'drag-select' | 'grid-sort'

/** 单题 */
export interface Question {
  id: string
  type: QuestionType
  title: string
  imageUrl?: string
  options: Option[]
  correctAnswer: string | string[] | number[]
  points: number
}

/** 整个问卷 */
export interface Survey {
  id: string
  title: string
  questions: Question[]
  createdAt: string
}

/** 用户作答答案映射 { questionId: answer } */
export type Answers = Record<string, string | string[] | number[]>

/** 评分结果 */
export interface QuestionResult {
  questionId: string
  correct: boolean
  userAnswer: string | string[] | number[]
  correctAnswer: string | string[] | number[]
  points: number
  earned: number
}

export interface QuizResult {
  total: number
  earned: number
  results: QuestionResult[]
}
