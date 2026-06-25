import { useCallback } from 'react'
import { DndContext, closestCenter, PointerSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, X } from 'lucide-react'
import type { Question, Option } from '../types/survey'

interface DragSelectCardProps {
  question: Question
  value: string[]
  onChange: (orderedIds: string[]) => void
}

/** 单个可排序选项 */
function SortableItem({ id, text, onRemove }: { id: string; text: string; onRemove: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex min-h-[48px] items-center gap-2 rounded-lg border border-voxly-border bg-voxly-card px-3 text-sm text-voxly-text"
    >
      <button {...attributes} {...listeners} className="touch-none text-voxly-text-dim hover:text-voxly-text">
        <GripVertical className="h-4 w-4" />
      </button>
      <span className="flex-1">{text}</span>
      <button onClick={() => onRemove(id)} className="text-voxly-text-dim hover:text-voxly-error">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

/** 拖拽选择 + 排序 */
function DragSelectCard({ question, value, onChange }: DragSelectCardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  )

  // 不在已选区的选项
  const availableOptions = (question.options as Option[]).filter((opt) => !value.includes(opt.id))

  const handleAdd = useCallback(
    (optId: string) => {
      onChange([...value, optId])
    },
    [value, onChange]
  )

  const handleRemove = useCallback(
    (optId: string) => {
      onChange(value.filter((id) => id !== optId))
    },
    [value, onChange]
  )

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (over && active.id !== over.id) {
        const oldIndex = value.indexOf(active.id as string)
        const newIndex = value.indexOf(over.id as string)
        onChange(arrayMove(value, oldIndex, newIndex))
      }
    },
    [value, onChange]
  )

  return (
    <div className="animate-slide-up">
      <h2 className="mb-6 text-xl font-bold leading-snug text-white">
        {question.title}
      </h2>

      {/* 备选区 */}
      {availableOptions.length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-voxly-text-dim">备选区（点击添加）</p>
          <div className="flex flex-wrap gap-2">
            {availableOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleAdd(opt.id)}
                className="min-h-[48px] rounded-lg border border-voxly-border bg-voxly-card px-4 text-sm text-voxly-text transition-all duration-200 hover:border-voxly-accent hover:bg-voxly-accent/10 active:scale-[0.97]"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 已选区 - 拖拽排序 */}
      <div className="rounded-xl border border-voxly-border bg-voxly-surface p-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-voxly-text-dim">
          已选（拖拽排序）
        </p>
        {value.length === 0 ? (
          <p className="py-6 text-center text-sm text-voxly-text-dim">点击上方选项添加到此处</p>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={value} strategy={verticalListSortingStrategy}>
              <div className="flex flex-col gap-2">
                {value.map((id) => {
                  const opt = (question.options as Option[]).find((o) => o.id === id)
                  return (
                    <SortableItem key={id} id={id} text={opt?.text ?? ''} onRemove={handleRemove} />
                  )
                })}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  )
}

export default DragSelectCard
