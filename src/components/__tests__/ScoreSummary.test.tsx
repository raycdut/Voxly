import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ScoreSummary from '../ScoreSummary'

describe('ScoreSummary', () => {
  it('显示得分和总分', () => {
    render(<ScoreSummary result={{ earned: 75, total: 100, results: [] }} />)
    expect(screen.getByText('75')).toBeInTheDocument()
    expect(screen.getByText(/100/)).toBeInTheDocument()
  })

  it('全分时显示优秀', () => {
    render(<ScoreSummary result={{ earned: 95, total: 100, results: [] }} />)
    expect(screen.getByText(/优秀/)).toBeInTheDocument()
  })

  it('0 分时显示不及格', () => {
    render(<ScoreSummary result={{ earned: 0, total: 100, results: [] }} />)
    expect(screen.getByText(/不及格/)).toBeInTheDocument()
  })

  it('60-70 分显示及格', () => {
    const { container } = render(
      <ScoreSummary
        result={{
          earned: 60,
          total: 100,
          results: [
            { questionId: 'q1', earned: 10, correct: true, userAnswer: 'a', correctAnswer: 'a', points: 10 },
            { questionId: 'q2', earned: 0, correct: false, userAnswer: 'b', correctAnswer: 'a', points: 10 },
          ],
        }}
      />
    )
    expect(screen.getByText(/及格/)).toBeInTheDocument()
    expect(container.textContent).toContain('正确')
    expect(container.textContent).toContain('错误')
  })
})
