import { useState, useCallback } from 'react'
import { DndContext, closestCenter, PointerSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, rectSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Question } from '../types/survey'

interface GridSortCardProps {
  question: Question
  value: number[]
  onChange: (tiles: number[]) => void
}

/** 单个 tile */
function SortableTile({ id, index, imageUrl }: { id: string; index: number; imageUrl?: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
  }

  const colors = [
    'from-cyan-500 to-blue-600',
    'from-purple-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-green-500 to-emerald-600',
    'from-rose-500 to-red-600',
    'from-indigo-500 to-violet-600',
    'from-teal-500 to-cyan-600',
    'from-fuchsia-500 to-purple-600',
    'from-yellow-500 to-amber-600',
  ]

  // 有图片时，根据 tile 索引定位到 3×3 网格中的对应切片
  if (imageUrl) {
    const col = index % 3
    const row = Math.floor(index / 3)
    style.backgroundImage = `url(${imageUrl})`
    style.backgroundSize = '300% 300%'
    style.backgroundPosition = `${col * 50}% ${row * 50}%`
    style.backgroundRepeat = 'no-repeat'
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`flex aspect-square cursor-grab touch-none items-center justify-center rounded-xl ${
        imageUrl ? 'bg-cover' : `bg-gradient-to-br ${colors[index % colors.length]} text-2xl font-bold`
      } text-white shadow-lg transition-shadow active:cursor-grabbing active:shadow-xl ${
        isDragging ? 'shadow-2xl ring-2 ring-voxly-accent' : ''
      }`}
    >
      {!imageUrl && (index + 1)}
    </div>
  )
}

/** 九宫格排序 */
function GridSortCard({ question, value, onChange }: GridSortCardProps) {
  const [tiles, setTiles] = useState<number[]>(() => {
    // 无默认值时随机打乱
    if (value.length === 9) return value
    const arr = Array.from({ length: 9 }, (_, i) => i)
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  })

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  )

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (over && active.id !== over.id) {
        const newTiles = [...tiles]
        const oldIndex = newTiles.indexOf(Number(active.id))
        const newIndex = newTiles.indexOf(Number(over.id))
        ;[newTiles[oldIndex], newTiles[newIndex]] = [newTiles[newIndex], newTiles[oldIndex]]
        setTiles(newTiles)
        onChange(newTiles)
      }
    },
    [tiles, onChange]
  )

  return (
    <div className="animate-slide-up">
      <h2 className="mb-6 text-xl font-bold leading-snug text-white">
        {question.title || '请按正确顺序排列图片'}
      </h2>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={tiles.map(String)} strategy={rectSortingStrategy}>
          <div className="mx-auto grid max-w-sm grid-cols-3 gap-2">
            {tiles.map((tileIndex) => (
              <SortableTile key={tileIndex} id={String(tileIndex)} index={tileIndex} imageUrl={question.imageUrl} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <p className="mt-4 text-center text-sm text-voxly-text-dim">
        拖拽 tile 交换位置，将图片恢复为正确顺序
      </p>
    </div>
  )
}

export default GridSortCard
