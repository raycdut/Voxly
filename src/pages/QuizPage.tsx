import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import QuestionRenderer from '../components/QuestionRenderer'
import NavButtons from '../components/NavButtons'
import ResetButton from '../components/ResetButton'
import { getSurvey, getAnswers, saveAnswers, clearAnswers } from '../lib/storage'
import type { Survey } from '../types/survey'

/** 答题页 */
function QuizPage() {
  const navigate = useNavigate()
  const [survey, setSurvey] = useState<Survey | null>(getSurvey)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [, forceUpdate] = useState(0)

  // 每次进入页面重新加载数据
  useEffect(() => {
    setSurvey(getSurvey())
  }, [])

  // 没有问卷数据时引导
  if (!survey || survey.questions.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 animate-fade-in">
        <p className="text-lg text-voxly-text-dim">暂无问卷，请先出题</p>
        <button
          onClick={() => navigate('/admin')}
          className="flex min-h-[52px] items-center gap-2 rounded-xl bg-voxly-accent px-6 text-base font-semibold text-white shadow-lg"
        >
          去出题
        </button>
      </div>
    )
  }

  const questions = survey.questions
  const currentQ = questions[currentIndex]
  const answers = getAnswers()

  const handleAnswer = useCallback(
    (answer: string | string[] | number[]) => {
      const newAnswers = { ...getAnswers(), [currentQ.id]: answer }
      saveAnswers(newAnswers)
      forceUpdate((n) => n + 1)
    },
    [currentQ.id]
  )

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    }
  }, [currentIndex, questions.length])

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1)
    }
  }, [currentIndex])

  const handleSubmit = useCallback(() => {
    navigate('/results')
  }, [navigate])

  const handleReset = useCallback(() => {
    clearAnswers()
    setCurrentIndex(0)
    forceUpdate((n) => n + 1)
  }, [])

  return (
    <div className="flex flex-1 flex-col items-center animate-fade-in">
      <div className="w-full max-w-2xl">
        {/* 顶部：重置按钮 */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-voxly-text-dim">
            {survey.title || '调查问卷'}
          </span>
          <ResetButton onReset={handleReset} />
        </div>

        {/* 进度条 */}
        <ProgressBar current={currentIndex + 1} total={questions.length} />

        {/* 题目渲染区 */}
        <div className="flex-1">
          <QuestionRenderer
            key={currentQ.id}
            question={currentQ}
            answer={answers[currentQ.id]}
            onAnswer={handleAnswer}
          />
        </div>

        {/* 导航按钮 */}
        <NavButtons
          onPrev={handlePrev}
          onNext={handleNext}
          onSubmit={handleSubmit}
          hasPrev={currentIndex > 0}
          isLast={currentIndex === questions.length - 1}
        />
      </div>
    </div>
  )
}

export default QuizPage
