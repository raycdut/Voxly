import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ResetButton from '../ResetButton'

describe('ResetButton', () => {
  it('渲染重置按钮', () => {
    render(<ResetButton onReset={vi.fn()} />)
    expect(screen.getByText(/重置|重新开始/i)).toBeInTheDocument()
  })

  it('点击后弹出确认对话框', () => {
    const onReset = vi.fn()
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ResetButton onReset={onReset} />)
    fireEvent.click(screen.getByText(/重置|重新开始/i))
    expect(confirm).toHaveBeenCalled()
    confirm.mockRestore()
  })

  it('确认后调用 onReset', () => {
    const onReset = vi.fn()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ResetButton onReset={onReset} />)
    fireEvent.click(screen.getByText(/重置|重新开始/i))
    expect(onReset).toHaveBeenCalled()
  })

  it('取消确认后不调用 onReset', () => {
    const onReset = vi.fn()
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<ResetButton onReset={onReset} />)
    fireEvent.click(screen.getByText(/重置|重新开始/i))
    expect(onReset).not.toHaveBeenCalled()
  })
})
