import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProgressBar from '../ProgressBar'

describe('ProgressBar', () => {
  it('渲染当前进度文本', () => {
    render(<ProgressBar current={2} total={10} />)
    expect(screen.getByText(/2 \/ 10/)).toBeInTheDocument()
  })

  it('显示百分比', () => {
    render(<ProgressBar current={5} total={10} />)
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('进度条宽度为百分比', () => {
    const { container } = render(<ProgressBar current={3} total={10} />)
    const bar = container.querySelector('[style*="width"]')
    expect(bar).toBeInTheDocument()
  })
})
