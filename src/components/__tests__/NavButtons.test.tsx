import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import NavButtons from '../NavButtons'

describe('NavButtons', () => {
  it('渲染下一题按钮', () => {
    render(<NavButtons hasPrev={false} isLast={false} onPrev={vi.fn()} onNext={vi.fn()} onSubmit={vi.fn()} />)
    expect(screen.getByText(/下一题|下一步/i)).toBeInTheDocument()
  })

  it('第一题时隐藏上一题按钮', () => {
    render(<NavButtons hasPrev={false} isLast={false} onPrev={vi.fn()} onNext={vi.fn()} onSubmit={vi.fn()} />)
    expect(screen.queryByText(/上一题|上一步/i)).not.toBeInTheDocument()
  })

  it('中间题时显示上一题按钮', () => {
    render(<NavButtons hasPrev={true} isLast={false} onPrev={vi.fn()} onNext={vi.fn()} onSubmit={vi.fn()} />)
    expect(screen.getByText(/上一题|上一步/i)).toBeInTheDocument()
  })

  it('最后一题时显示提交按钮', () => {
    render(<NavButtons hasPrev={true} isLast={true} onPrev={vi.fn()} onNext={vi.fn()} onSubmit={vi.fn()} />)
    expect(screen.getByText(/提交/)).toBeInTheDocument()
  })

  it('点击下一题触发 onNext', () => {
    const onNext = vi.fn()
    render(<NavButtons hasPrev={false} isLast={false} onPrev={vi.fn()} onNext={onNext} onSubmit={vi.fn()} />)
    fireEvent.click(screen.getByText(/下一题|下一步/i))
    expect(onNext).toHaveBeenCalledOnce()
  })
})
