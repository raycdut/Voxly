import { RotateCcw } from 'lucide-react'

interface ResetButtonProps {
  onReset: () => void
}

/** 重置答题按钮（防误触确认） */
function ResetButton({ onReset }: ResetButtonProps) {
  const handleReset = () => {
    if (window.confirm('确定要重置所有答案吗？')) {
      onReset()
    }
  }

  return (
    <button
      onClick={handleReset}
      className="flex min-h-[48px] items-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-4 text-sm text-voxly-text-dim transition-all duration-200 hover:border-voxly-error hover:text-voxly-error active:scale-[0.98]"
    >
      <RotateCcw className="h-4 w-4" />
      重置
    </button>
  )
}

export default ResetButton
