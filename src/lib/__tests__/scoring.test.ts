import { describe, it, expect } from 'vitest'
import { gradeQuiz } from '../scoring'
import type { Survey } from '../../types/survey'

/** 创建一个测试用问卷 */
function createMockSurvey(): Survey {
  return {
    id: 'test-survey',
    title: '测试问卷',
    createdAt: '2026-01-01',
    questions: [
      {
        id: 'q1',
        type: 'single',
        title: '单选题',
        options: [
          { id: 'a1', text: 'A', order: 0 },
          { id: 'a2', text: 'B', order: 1 },
          { id: 'a3', text: 'C', order: 2 },
        ],
        correctAnswer: 'a1',
        points: 10,
      },
      {
        id: 'q2',
        type: 'multiple',
        title: '多选题',
        options: [
          { id: 'b1', text: 'X', order: 0 },
          { id: 'b2', text: 'Y', order: 1 },
          { id: 'b3', text: 'Z', order: 2 },
        ],
        correctAnswer: ['b1', 'b3'],
        points: 20,
      },
      {
        id: 'q3',
        type: 'drag-select',
        title: '拖拽排序',
        options: [
          { id: 'c1', text: '一', order: 0 },
          { id: 'c2', text: '二', order: 1 },
          { id: 'c3', text: '三', order: 2 },
        ],
        correctAnswer: ['c3', 'c2', 'c1'],
        points: 15,
      },
      {
        id: 'q4',
        type: 'grid-sort',
        title: '九宫格',
        options: [],
        correctAnswer: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        points: 30,
      },
    ],
  }
}

describe('gradeQuiz - 评分逻辑', () => {
  const survey = createMockSurvey()

  /** 单选题评分测试 */
  it('单选题：正确答案给全分', () => {
    const result = gradeQuiz(survey, { q1: 'a1' })
    const q1Result = result.results.find((r) => r.questionId === 'q1')
    expect(q1Result?.earned).toBe(10)
    expect(q1Result?.correct).toBe(true)
  })

  it('单选题：错误答案得0分', () => {
    const result = gradeQuiz(survey, { q1: 'a2' })
    const q1Result = result.results.find((r) => r.questionId === 'q1')
    expect(q1Result?.earned).toBe(0)
    expect(q1Result?.correct).toBe(false)
  })

  /** 多选题评分测试 */
  it('多选题：完全正确给全分', () => {
    const result = gradeQuiz(survey, { q2: ['b1', 'b3'] })
    const q2Result = result.results.find((r) => r.questionId === 'q2')
    expect(q2Result?.earned).toBe(20)
    expect(q2Result?.correct).toBe(true)
  })

  it('多选题：顺序不同但集合相同给全分', () => {
    const result = gradeQuiz(survey, { q2: ['b3', 'b1'] })
    const q2Result = result.results.find((r) => r.questionId === 'q2')
    expect(q2Result?.earned).toBe(20)
    expect(q2Result?.correct).toBe(true)
  })

  it('多选题：漏选得0分', () => {
    const result = gradeQuiz(survey, { q2: ['b1'] })
    const q2Result = result.results.find((r) => r.questionId === 'q2')
    expect(q2Result?.earned).toBe(0)
    expect(q2Result?.correct).toBe(false)
  })

  it('多选题：多选得0分', () => {
    const result = gradeQuiz(survey, { q2: ['b1', 'b2', 'b3'] })
    const q2Result = result.results.find((r) => r.questionId === 'q2')
    expect(q2Result?.earned).toBe(0)
    expect(q2Result?.correct).toBe(false)
  })

  /** 拖拽选择评分测试 */
  it('拖拽选择：完全匹配给全分', () => {
    const result = gradeQuiz(survey, { q3: ['c3', 'c2', 'c1'] })
    const q3Result = result.results.find((r) => r.questionId === 'q3')
    expect(q3Result?.earned).toBe(15)
    expect(q3Result?.correct).toBe(true)
  })

  it('拖拽选择：部分正确按比例给分', () => {
    const result = gradeQuiz(survey, { q3: ['c1', 'c2', 'c3'] })
    const q3Result = result.results.find((r) => r.questionId === 'q3')
    // c2 位置正确（位置1），1/3 * 15 = 5
    expect(q3Result?.earned).toBe(5)
    expect(q3Result?.correct).toBe(false)
  })

  it('拖拽选择：全错得0分', () => {
    const result = gradeQuiz(survey, { q3: ['c1', 'c3', 'c2'] })
    const q3Result = result.results.find((r) => r.questionId === 'q3')
    // 0 个位置正确
    expect(q3Result?.earned).toBe(0)
    expect(q3Result?.correct).toBe(false)
  })

  /** 九宫格评分测试 */
  it('九宫格：全部正确给全分', () => {
    const result = gradeQuiz(survey, { q4: [0, 1, 2, 3, 4, 5, 6, 7, 8] })
    const q4Result = result.results.find((r) => r.questionId === 'q4')
    expect(q4Result?.earned).toBe(30)
    expect(q4Result?.correct).toBe(true)
  })

  it('九宫格：部分正确按比例给分', () => {
    const result = gradeQuiz(survey, { q4: [8, 1, 2, 3, 4, 5, 6, 7, 0] })
    const q4Result = result.results.find((r) => r.questionId === 'q4')
    // 中间 7 个正确：7/9 * 30 = 23
    expect(q4Result?.earned).toBe(23)
    expect(q4Result?.correct).toBe(false)
  })

  /** 未作答 */
  it('未作答的题目得0分', () => {
    const result = gradeQuiz(survey, {})
    const q1Result = result.results.find((r) => r.questionId === 'q1')
    expect(q1Result?.earned).toBe(0)
    expect(q1Result?.correct).toBe(false)
  })

  /** 边界情况 */
  it('未知题型返回 0 分', () => {
    const badSurvey = {
      ...survey,
      questions: [{ ...survey.questions[0], id: 'bad', type: 'unknown-type' as any, correctAnswer: 'a1', points: 10 }],
    }
    const result = gradeQuiz(badSurvey, { bad: 'a1' })
    expect(result.results[0].earned).toBe(0)
    expect(result.results[0].correct).toBe(false)
  })

  it('分数为 0 时正确也返回 0', () => {
    const zeroSurvey = {
      ...survey,
      questions: [{ ...survey.questions[0], id: 'zero', points: 0, correctAnswer: 'a1' }],
    }
    const result = gradeQuiz(zeroSurvey, { zero: 'a1' })
    expect(result.results[0].earned).toBe(0)
    expect(result.results[0].correct).toBe(true)
  })

  it('drag-select 没有正确答案时返回 0', () => {
    const emptySurvey = {
      ...survey,
      questions: [survey.questions[0], survey.questions[1], { ...survey.questions[2], correctAnswer: [] }],
    }
    const result = gradeQuiz(emptySurvey, { q3: ['c1', 'c2', 'c3'] })
    expect(result.results[2].earned).toBe(0)
    expect(result.results[2].correct).toBe(false)
  })

  /** 总分统计 */
  it('总分 = 所有题目分值之和', () => {
    const result = gradeQuiz(survey, { q1: 'a1', q2: ['b1', 'b3'], q3: ['c3', 'c2', 'c1'], q4: [0, 1, 2, 3, 4, 5, 6, 7, 8] })
    expect(result.total).toBe(75)
    expect(result.earned).toBe(75)
  })

  it('部分正确时总分正确', () => {
    const result = gradeQuiz(survey, { q1: 'a1', q2: ['b1', 'b3'], q3: ['c1', 'c2', 'c3'] })
    expect(result.total).toBe(75)
    // q1: 10, q2: 20, q3: 5 (1/3位置正确), q4: 0 (未作答)
    expect(result.earned).toBe(35)
  })
})
