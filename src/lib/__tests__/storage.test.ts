import { describe, it, expect, beforeEach } from 'vitest'
import { getSurvey, saveSurvey, getAnswers, saveAnswers, clearAnswers } from '../storage'
import type { Survey } from '../../types/survey'

/** 创建一个测试问卷 */
function createTestSurvey(): Survey {
  return {
    id: 'test-1',
    title: '测试问卷',
    createdAt: '2026-01-01',
    questions: [
      {
        id: 'q1',
        type: 'single',
        title: '测试题',
        options: [{ id: 'opt1', text: '是', order: 0 }],
        correctAnswer: 'opt1',
        points: 10,
      },
    ],
  }
}

describe('storage - 本地存储', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  /** 保存和读取问卷 */
  it('保存问卷后可以读取', () => {
    const survey = createTestSurvey()
    saveSurvey(survey)
    const loaded = getSurvey()
    expect(loaded).toEqual(survey)
    expect(loaded?.title).toBe('测试问卷')
    expect(loaded?.questions).toHaveLength(1)
  })

  it('无问卷数据时返回 null', () => {
    const loaded = getSurvey()
    expect(loaded).toBeNull()
  })

  it('保存问卷覆盖旧数据', () => {
    const s1 = createTestSurvey()
    saveSurvey(s1)
    const s2 = { ...s1, title: '更新后的问卷' }
    saveSurvey(s2)
    const loaded = getSurvey()
    expect(loaded?.title).toBe('更新后的问卷')
    expect(loaded?.id).toBe('test-1')
  })

  /** 作答记录 */
  it('保存和读取作答记录', () => {
    const answers = { q1: 'opt1', q2: ['a', 'b'] }
    saveAnswers(answers)
    const loaded = getAnswers()
    expect(loaded).toEqual(answers)
  })

  it('无作答记录时返回空对象', () => {
    const loaded = getAnswers()
    expect(loaded).toEqual({})
  })

  it('清空作答记录', () => {
    saveAnswers({ q1: 'opt1' })
    clearAnswers()
    const loaded = getAnswers()
    expect(loaded).toEqual({})
  })

  it('保存作答记录覆盖旧数据', () => {
    saveAnswers({ q1: 'old' })
    saveAnswers({ q1: 'new' })
    const loaded = getAnswers()
    expect(loaded.q1).toBe('new')
  })

  /** 异常数据处理 */
  it('localStorage 中格式错误的 JSON 返回 null', () => {
    localStorage.setItem('voxly-survey', 'invalid json')
    const loaded = getSurvey()
    expect(loaded).toBeNull()
  })

  it('localStorage 中格式错误的 JSON 返回空对象', () => {
    localStorage.setItem('voxly-answers', 'invalid json')
    const loaded = getAnswers()
    expect(loaded).toEqual({})
  })
})
