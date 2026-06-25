import { CheckCircle, XCircle } from 'lucide-react'
import type { QuizResult } from '../types/survey'

interface ScoreSummaryProps {
  result: QuizResult
}

/** 成绩汇总组件 */
function ScoreSummary({ result }: ScoreSummaryProps) {
  const pct = result.total > 0 ? Math.round((result.earned / result.total) * 100) : 0
  const correctCount = result.results.filter((r) => r.correct).length

  const getGradeInfo = () => {
    if (pct >= 90) return { label: '优秀', color: 'text-voxly-success' }
    if (pct >= 70) return { label: '良好', color: 'text-voxly-accent' }
    if (pct >= 60) return { label: '及格', color: 'text-voxly-gold' }
    return { label: '不及格', color: 'text-voxly-error' }
  }

  const grade = getGradeInfo()

  return (
    <div className="animate-scale-in mb-8 rounded-2xl border border-voxly-border bg-voxly-card p-8 text-center">
      <h2 className="mb-6 text-2xl font-bold text-white">答题完成！</h2>

      {/* 大分数 */}
      <div className="mb-2">
        <span className="text-6xl font-extrabold text-white">{result.earned}</span>
        <span className="text-2xl text-voxly-text-dim"> / {result.total}</span>
      </div>

      {/* 评分等级 */}
      <p className={`mb-6 text-lg font-semibold ${grade.color}`}>{grade.label}</p>

      {/* 统计信息 */}
      <div className="mx-auto flex max-w-xs justify-center gap-8">
        <div className="flex flex-col items-center gap-1">
          <CheckCircle className="h-6 w-6 text-voxly-success" />
          <span className="text-lg font-bold text-white">{correctCount}</span>
          <span className="text-xs text-voxly-text-dim">正确</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <XCircle className="h-6 w-6 text-voxly-error" />
          <span className="text-lg font-bold text-white">{result.results.length - correctCount}</span>
          <span className="text-xs text-voxly-text-dim">错误</span>
        </div>
      </div>
    </div>
  )
}

export default ScoreSummary
