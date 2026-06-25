interface ProgressBarProps {
  current: number
  total: number
}

/** 答题进度条 */
function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-voxly-text">
          第 {current} / {total} 题
        </span>
        <span className="text-voxly-text-dim">{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-voxly-card">
        <div
          className="h-full rounded-full bg-gradient-to-r from-voxly-accent to-voxly-accent-hover transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
