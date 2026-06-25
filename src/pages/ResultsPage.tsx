import { useNavigate } from 'react-router-dom'
import { RotateCcw, FileEdit } from 'lucide-react'
import ScoreSummary from '../components/ScoreSummary'
import QuestionReviewList from '../components/QuestionReviewList'
import { getSurvey, getAnswers, clearAnswers } from '../lib/storage'
import { gradeQuiz } from '../lib/scoring'

/** 成绩页 */
function ResultsPage() {
  const navigate = useNavigate()
  const survey = getSurvey()
  const answers = getAnswers()

  // 没有问卷数据时引导创建
  if (!survey || survey.questions.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 animate-fade-in">
        <p className="text-lg text-voxly-text-dim">暂无问卷数据</p>
        <button
          onClick={() => navigate('/admin')}
          className="flex min-h-[52px] items-center gap-2 rounded-xl bg-voxly-accent px-6 text-base font-semibold text-white shadow-lg shadow-voxly-accent/20 transition-all duration-200 hover:bg-voxly-accent-hover"
        >
          <FileEdit className="h-5 w-5" />
          去出题
        </button>
      </div>
    )
  }

  const result = gradeQuiz(survey, answers)

  const handleRetry = () => {
    clearAnswers()
    navigate('/quiz')
  }

  return (
    <div className="flex flex-col animate-fade-in">
      <ScoreSummary result={result} />
      <QuestionReviewList survey={survey} result={result} />

      {/* 操作按钮 */}
      <div className="mt-8 flex gap-3">
        <button
          onClick={handleRetry}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl border border-voxly-border bg-voxly-card px-6 text-base font-medium text-voxly-text transition-all duration-200 hover:border-voxly-accent hover:text-voxly-accent active:scale-[0.98]"
        >
          <RotateCcw className="h-5 w-5" />
          再来一次
        </button>
        <button
          onClick={() => navigate('/admin')}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-voxly-accent px-6 text-base font-semibold text-white shadow-lg shadow-voxly-accent/20 transition-all duration-200 hover:bg-voxly-accent-hover active:scale-[0.98]"
        >
          <FileEdit className="h-5 w-5" />
          出题
        </button>
      </div>
    </div>
  )
}

export default ResultsPage
