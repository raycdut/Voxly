import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { DndContext, closestCenter, PointerSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { v4 as uuid } from 'uuid'
import {
  Plus,
  Trash2,
  GripVertical,
  Eye,
  Download,
  Upload,
  ArrowLeft,
  CircleDot,
  CheckSquare,
  Move,
  Grid3X3,
} from 'lucide-react'
import { getSurvey, saveSurvey } from '../lib/storage'
import type { Survey, Question, QuestionType, Option } from '../types/survey'

/** 题型选项 */
const QUESTION_TYPES: { value: QuestionType; label: string; icon: React.ReactNode }[] = [
  { value: 'single', label: '单选', icon: <CircleDot className="h-4 w-4" /> },
  { value: 'multiple', label: '多选', icon: <CheckSquare className="h-4 w-4" /> },
  { value: 'drag-select', label: '拖拽选择', icon: <Move className="h-4 w-4" /> },
  { value: 'grid-sort', label: '九宫格', icon: <Grid3X3 className="h-4 w-4" /> },
]

/** 可拖拽的题目列表项 */
function SortableQuestionItem({
  question,
  index,
  isActive,
  onSelect,
  onDelete,
}: {
  question: Question
  index: number
  isActive: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: question.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }

  const typeInfo = QUESTION_TYPES.find((t) => t.value === question.type)

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all ${
        isActive
          ? 'border-voxly-accent bg-voxly-accent/8 text-white shadow-sm shadow-voxly-accent/5'
          : 'border-voxly-border bg-voxly-card text-voxly-text hover:border-voxly-text-dim'
      }`}
      onClick={onSelect}
    >
      <button {...attributes} {...listeners} className="touch-none text-voxly-text-dim transition-colors hover:text-voxly-text">
        <GripVertical className="h-4 w-4" />
      </button>
      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors ${
        isActive ? 'bg-voxly-accent/20 text-voxly-accent' : 'bg-voxly-surface text-voxly-text-dim'
      }`}>
        {index + 1}
      </span>
      <span className="text-voxly-accent">{typeInfo?.icon}</span>
      <span className="flex-1 truncate font-medium">{question.title || '未命名题目'}</span>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-voxly-text-dim opacity-0 transition-all hover:bg-voxly-error/10 hover:text-voxly-error group-hover:opacity-100 active:scale-95"
        title="删除题目"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}

/** 题目编辑器 - AdminPage */
function AdminPage() {
  const navigate = useNavigate()
  const [survey, setSurveyState] = useState<Survey>(() => getSurvey() || createDefaultSurvey())
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(
    survey.questions[0]?.id ?? null
  )

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  )

  const persist = (s: Survey) => {
    saveSurvey(s)
    setSurveyState(s)
  }

  const activeQuestion = survey.questions.find((q) => q.id === activeQuestionId)

  /** 添加题目 */
  const handleAddQuestion = useCallback(() => {
    const newQ: Question = {
      id: uuid(),
      type: 'single',
      title: '',
      options: [
        { id: uuid(), text: '选项 A', order: 0 },
        { id: uuid(), text: '选项 B', order: 1 },
      ],
      correctAnswer: '',
      points: 10,
    }
    const updated = { ...survey, questions: [...survey.questions, newQ] }
    persist(updated)
    setActiveQuestionId(newQ.id)
  }, [survey])

  /** 删除题目 */
  const handleDeleteQuestion = useCallback(
    (id: string) => {
      if (survey.questions.length <= 1) return
      const updated = { ...survey, questions: survey.questions.filter((q) => q.id !== id) }
      persist(updated)
      if (activeQuestionId === id) {
        setActiveQuestionId(updated.questions[0]?.id ?? null)
      }
    },
    [survey, activeQuestionId]
  )

  /** 更新当前题目字段 */
  const updateQuestion = useCallback(
    (patch: Partial<Question>) => {
      if (!activeQuestionId) return
      const updated = {
        ...survey,
        questions: survey.questions.map((q) =>
          q.id === activeQuestionId ? { ...q, ...patch } : q
        ),
      }
      persist(updated)
    },
    [survey, activeQuestionId]
  )

  /** 拖拽排序结束 */
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (over && active.id !== over.id) {
        const oldIndex = survey.questions.findIndex((q) => q.id === active.id)
        const newIndex = survey.questions.findIndex((q) => q.id === over.id)
        const updated = {
          ...survey,
          questions: arrayMove(survey.questions, oldIndex, newIndex),
        }
        persist(updated)
      }
    },
    [survey]
  )

  /** 添加选项 */
  const handleAddOption = useCallback(() => {
    if (!activeQuestion) return
    const label = String.fromCharCode(65 + activeQuestion.options.length) // A, B, C...
    const newOpt: Option = {
      id: uuid(),
      text: `选项 ${label}`,
      order: activeQuestion.options.length,
    }
    updateQuestion({ options: [...activeQuestion.options, newOpt] })
  }, [activeQuestion])

  /** 更新选项 */
  const handleUpdateOption = useCallback(
    (optId: string, text: string) => {
      if (!activeQuestion) return
      updateQuestion({
        options: activeQuestion.options.map((o) => (o.id === optId ? { ...o, text } : o)),
      })
    },
    [activeQuestion]
  )

  /** 删除选项 */
  const handleDeleteOption = useCallback(
    (optId: string) => {
      if (!activeQuestion || activeQuestion.options.length <= 1) return
      updateQuestion({
        options: activeQuestion.options.filter((o) => o.id !== optId),
      })
    },
    [activeQuestion]
  )

  /** 设为正确答案（单选/多选/拖拽选择） */
  const handleSetCorrect = useCallback(
    (optId: string) => {
      if (!activeQuestion) return
      if (activeQuestion.type === 'single') {
        updateQuestion({ correctAnswer: optId })
      } else if (activeQuestion.type === 'multiple') {
        const current = (Array.isArray(activeQuestion.correctAnswer)
          ? activeQuestion.correctAnswer
          : []) as string[]
        const next = current.includes(optId)
          ? current.filter((id) => id !== optId)
          : [...current, optId]
        updateQuestion({ correctAnswer: next })
      } else if (activeQuestion.type === 'drag-select') {
        // 在正确答案序列中切换：添加到最后或移除
        const current = (Array.isArray(activeQuestion.correctAnswer)
          ? activeQuestion.correctAnswer
          : []) as string[]
        const next = current.includes(optId)
          ? current.filter((id) => id !== optId)
          : [...current, optId]
        updateQuestion({ correctAnswer: next })
      }
    },
    [activeQuestion]
  )

  /** 拖拽选择：调整正确答案顺序 */
  const handleDragSelectCorrectReorder = useCallback(
    (event: DragEndEvent) => {
      if (!activeQuestion || activeQuestion.type !== 'drag-select') return
      const { active, over } = event
      if (over && active.id !== over.id) {
        const current = (Array.isArray(activeQuestion.correctAnswer)
          ? activeQuestion.correctAnswer
          : []) as string[]
        const oldIndex = current.indexOf(active.id as string)
        const newIndex = current.indexOf(over.id as string)
        const next = arrayMove(current, oldIndex, newIndex)
        updateQuestion({ correctAnswer: next })
      }
    },
    [activeQuestion]
  )

  /** 导出 JSON */
  const handleExport = useCallback(() => {
    const blob = new Blob([JSON.stringify(survey, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `voxly-survey-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [survey])

  /** 导入 JSON */
  const handleImport = useCallback(() => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result as string) as Survey
          persist(imported)
          setActiveQuestionId(imported.questions[0]?.id ?? null)
        } catch {
          alert('导入失败：JSON 格式错误')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }, [])

  return (
    <div className="flex flex-1 flex-col items-center animate-fade-in">
      <div className="w-full max-w-6xl">
        {/* 顶部导航 */}
        <div className="rounded-xl border border-voxly-border bg-voxly-surface px-4 py-4" style={{ marginBottom: '1.5rem' }}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-voxly-text-dim transition-all hover:bg-voxly-card hover:text-white active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>返回</span>
              </button>
              <div className="hidden h-6 w-px bg-voxly-border lg:block" />
            </div>
            <input
              value={survey.title}
              onChange={(e) => persist({ ...survey, title: e.target.value })}
              placeholder="输入问卷标题..."
              className="min-w-0 flex-1 rounded-lg border border-voxly-border bg-voxly-card px-4 py-2.5 text-lg font-semibold text-white outline-none transition-all placeholder:text-voxly-text-dim/50 focus:border-voxly-accent"
            />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleExport}
                className="flex h-10 items-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-4 text-sm font-medium text-voxly-text-dim transition-all hover:border-voxly-accent hover:text-voxly-accent active:scale-95"
              >
                <Download className="h-4 w-4" />
                <span>导出</span>
              </button>
              <button
                onClick={handleImport}
                className="flex h-10 items-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-4 text-sm font-medium text-voxly-text-dim transition-all hover:border-voxly-accent hover:text-voxly-accent active:scale-95"
              >
                <Upload className="h-4 w-4" />
                <span>导入</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:items-start">
          {/* 左侧：题目列表 */}
          <div className="lg:w-80 lg:min-w-80">
            <div className="rounded-xl border border-voxly-border bg-voxly-surface p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">题目列表</h3>
                  <p className="mt-1 text-xs text-voxly-text-dim">共 {survey.questions.length} 题</p>
                </div>
                <button
                  onClick={handleAddQuestion}
                  className="flex h-9 items-center gap-1.5 rounded-lg bg-voxly-accent px-3 text-sm font-medium text-white transition-all hover:bg-voxly-accent-hover active:scale-95"
                >
                  <Plus className="h-4 w-4" />
                  添加
                </button>
              </div>

              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={survey.questions.map((q) => q.id)} strategy={verticalListSortingStrategy}>
                  <div className="flex flex-col gap-2.5 max-h-[calc(100vh-340px)] overflow-y-auto pr-1">
                    {survey.questions.map((q, i) => (
                      <SortableQuestionItem
                        key={q.id}
                        question={q}
                        index={i}
                        isActive={q.id === activeQuestionId}
                        onSelect={() => setActiveQuestionId(q.id)}
                        onDelete={() => handleDeleteQuestion(q.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={handleAddQuestion}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-dashed border-voxly-border text-sm font-medium text-voxly-text-dim transition-all hover:border-voxly-accent hover:text-voxly-accent active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" />
                  添加题目
                </button>
                <button
                  onClick={() => window.open(`/quiz?preview`, '_blank')}
                  className="flex h-11 items-center justify-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-4 text-sm font-medium text-voxly-text transition-all hover:border-voxly-accent hover:text-voxly-accent active:scale-[0.98]"
                >
                  <Eye className="h-4 w-4" />
                  预览
                </button>
              </div>
            </div>
          </div>

          {/* 右侧：题目编辑区 */}
          <div className="min-w-0 flex-1">
            {activeQuestion ? (
              <div className="animate-fade-in rounded-xl border border-voxly-border bg-voxly-surface p-6">
                <div className="mb-6 flex flex-col gap-4 border-b border-voxly-border pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-white">编辑题目</h2>
                    <p className="mt-1 text-sm text-voxly-text-dim">调整题型、内容、选项与正确答案。</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-voxly-text-dim">分值</label>
                    <input
                      type="number"
                      value={activeQuestion.points}
                      onChange={(e) => updateQuestion({ points: Math.max(1, parseInt(e.target.value) || 10) })}
                      min={1}
                      className="w-24 rounded-lg border border-voxly-border bg-voxly-card px-3 py-2 text-sm text-white outline-none transition-all focus:border-voxly-accent"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <section>
                    <label className="mb-3 block text-sm font-medium text-voxly-text">题型</label>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {QUESTION_TYPES.map((t) => (
                        <button
                          key={t.value}
                          onClick={() => {
                            updateQuestion({
                              type: t.value,
                              correctAnswer: t.value === 'grid-sort' ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : '',
                            })
                          }}
                          className={`flex h-20 flex-col items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-all active:scale-95 ${
                            activeQuestion.type === t.value
                              ? 'border-voxly-accent bg-voxly-accent/8 text-voxly-accent'
                              : 'border-voxly-border bg-voxly-card text-voxly-text-dim hover:border-voxly-text-dim hover:text-white'
                          }`}
                        >
                          {t.icon}
                          <span>{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  <section>
                    <label className="mb-3 block text-sm font-medium text-voxly-text">题目内容</label>
                    <textarea
                      value={activeQuestion.title}
                      onChange={(e) => updateQuestion({ title: e.target.value })}
                      placeholder="输入题目内容..."
                      rows={3}
                      className="w-full resize-none rounded-xl border border-voxly-border bg-voxly-card px-4 py-3 text-base text-white outline-none transition-all placeholder:text-voxly-text-dim/50 focus:border-voxly-accent"
                    />
                  </section>

                  {activeQuestion.type !== 'grid-sort' && (
                    <section>
                      <div className="mb-3 flex items-center justify-between">
                        <label className="text-sm font-medium text-voxly-text">选项</label>
                        <button
                          onClick={handleAddOption}
                          className="flex h-9 items-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-3 text-sm font-medium text-voxly-accent transition-all hover:border-voxly-accent hover:bg-voxly-accent/5 active:scale-95"
                        >
                          <Plus className="h-4 w-4" />
                          添加选项
                        </button>
                      </div>
                      <div className="space-y-3">
                        {activeQuestion.options
                          .sort((a, b) => a.order - b.order)
                          .map((opt) => {
                            const isCorrect = isOptionCorrect(activeQuestion, opt.id)
                            return (
                              <div key={opt.id} className="group flex items-center gap-3">
                                <button
                                  onClick={() => handleSetCorrect(opt.id)}
                                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-all active:scale-95 ${
                                    isCorrect
                                      ? 'border-voxly-success bg-voxly-success/10 text-voxly-success'
                                      : 'border-voxly-border bg-voxly-card text-voxly-text-dim hover:border-voxly-text-dim'
                                  }`}
                                  title="切换正确答案"
                                >
                                  {activeQuestion.type === 'single' ? (isCorrect ? '✓' : '○') : isCorrect ? '✓' : '□'}
                                </button>
                                <input
                                  value={opt.text}
                                  onChange={(e) => handleUpdateOption(opt.id, e.target.value)}
                                  placeholder="输入选项内容..."
                                  className="flex-1 rounded-xl border border-voxly-border bg-voxly-card px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-voxly-text-dim/50 focus:border-voxly-accent"
                                />
                                <button
                                  onClick={() => handleDeleteOption(opt.id)}
                                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-voxly-text-dim opacity-0 transition-all hover:bg-voxly-error/10 hover:text-voxly-error group-hover:opacity-100 active:scale-95"
                                  title="删除选项"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            )
                          })}
                      </div>
                    </section>
                  )}

                  {activeQuestion.type === 'drag-select' && (
                    <section className="rounded-xl border border-voxly-border bg-voxly-card/30 p-4">
                      <DragSelectCorrectAnswer
                        question={activeQuestion}
                        sensors={sensors}
                        onReorder={handleDragSelectCorrectReorder}
                        onToggle={handleSetCorrect}
                      />
                    </section>
                  )}

                  {activeQuestion.type === 'grid-sort' && (
                    <section className="space-y-4">
                      <div>
                        <label className="mb-3 block text-sm font-medium text-voxly-text">图片 URL</label>
                        <input
                          value={activeQuestion.imageUrl ?? ''}
                          onChange={(e) => updateQuestion({ imageUrl: e.target.value || undefined })}
                          placeholder="输入图片链接，将自动切成 3×3 九宫格..."
                          className="w-full rounded-xl border border-voxly-border bg-voxly-card px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-voxly-text-dim/50 focus:border-voxly-accent"
                        />
                      </div>
                      <div className="rounded-xl border border-voxly-border bg-voxly-card/50 p-4">
                        <p className="text-sm leading-relaxed text-voxly-text-dim">
                          九宫格排序题会按照固定顺序 <code className="mx-1 rounded bg-voxly-surface px-2 py-0.5 text-voxly-accent font-mono">[0,1,2,3,4,5,6,7,8]</code>
                          作为正确答案，用户通过拖拽复原图片。
                        </p>
                      </div>
                    </section>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex min-h-[520px] items-center justify-center rounded-xl border border-dashed border-voxly-border bg-voxly-surface/50 p-16">
                <div className="text-center">
                  <p className="text-lg font-medium text-white">点击左侧题目开始编辑</p>
                  <p className="mt-2 text-sm text-voxly-text-dim">或点击“添加题目”创建新题</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/** 拖拽选择题型 - 正确答案顺序配置子组件 */
function DragSelectCorrectAnswer({
  question,
  sensors,
  onReorder,
  onToggle,
}: {
  question: Question
  sensors: ReturnType<typeof useSensor>[]
  onReorder: (event: DragEndEvent) => void
  onToggle: (optId: string) => void
}) {
  const correctOrder = (Array.isArray(question.correctAnswer)
    ? question.correctAnswer
    : []) as string[]
  const correctOptions = correctOrder
    .map((id) => question.options.find((o) => o.id === id))
    .filter(Boolean) as Option[]

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <label className="text-sm font-medium text-voxly-text">
          正确答案顺序
        </label>
        <span className="text-xs text-voxly-text-dim">
          拖拽下方项调整顺序
        </span>
      </div>
      {correctOptions.length > 0 ? (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onReorder}>
          <SortableContext items={correctOptions.map((o) => o.id)} strategy={verticalListSortingStrategy}>
            <div className="flex flex-col gap-2">
              {correctOptions.map((opt, i) => (
                <div
                  key={opt.id}
                  className="group flex min-h-[44px] items-center gap-3 rounded-xl border border-voxly-success/25 bg-voxly-success/5 px-4 text-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-voxly-success/15 text-xs font-bold text-voxly-success">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-voxly-text">{opt.text}</span>
                  <button
                    onClick={() => onToggle(opt.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-voxly-text-dim opacity-0 transition-all hover:bg-voxly-error/10 hover:text-voxly-error active:scale-95 group-hover:opacity-100"
                    title="从正确答案中移除"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : (
        <div className="rounded-xl border border-dashed border-voxly-border bg-voxly-card/30 p-6 text-center">
          <p className="text-sm font-medium text-voxly-text-dim">
            尚未设置正确答案顺序
          </p>
          <p className="mt-1 text-xs text-voxly-text-dim/60">
            在上方选项列表中点击按钮选择答案顺序
          </p>
        </div>
      )}
    </div>
  )
}

/** 判断选项是否为正确答案（适用于 single / multiple / drag-select） */
function isOptionCorrect(question: Question, optId: string): boolean {
  if (question.type === 'single') {
    return question.correctAnswer === optId
  }
  if (question.type === 'multiple' || question.type === 'drag-select') {
    return Array.isArray(question.correctAnswer) && (question.correctAnswer as string[]).includes(optId)
  }
  return false
}

/** 创建默认问卷 */
function createDefaultSurvey(): Survey {
  return {
    id: uuid(),
    title: '我的调查问卷',
    questions: [
      {
        id: uuid(),
        type: 'single',
        title: 'AI 芯片龙头是哪家？',
        options: [
          { id: uuid(), text: '英伟达', order: 0 },
          { id: uuid(), text: 'AMD', order: 1 },
          { id: uuid(), text: '英特尔', order: 2 },
        ],
        correctAnswer: '',
        points: 10,
      },
    ],
    createdAt: new Date().toISOString(),
  }
}

export default AdminPage
