import { useNavigate } from 'react-router-dom'
import { FileEdit, Play } from 'lucide-react'

/** 首页：选择"出题"或"答题" */
function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-12 animate-fade-in">
      {/* Logo & 标题 */}
      <div className="text-center">
        <h1 className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
          Voxly
        </h1>
        <p className="mt-3 text-lg text-voxly-text-dim">
          调查问卷 · 触摸屏优化
        </p>
      </div>

      {/* 模式选择按钮 */}
      <div className="flex w-full flex-col gap-4 sm:flex-row">
        <button
          onClick={() => navigate('/admin')}
          className="group flex flex-1 items-center justify-center gap-3 rounded-2xl border border-voxly-border bg-voxly-card px-8 py-6 text-lg font-semibold text-white transition-all duration-200 hover:border-voxly-accent hover:bg-voxly-accent/10 active:scale-[0.98] min-h-[64px]"
        >
          <FileEdit className="h-6 w-6 text-voxly-accent transition-transform group-hover:scale-110" />
          出题
        </button>
        <button
          onClick={() => navigate('/quiz')}
          className="group flex flex-1 items-center justify-center gap-3 rounded-2xl bg-voxly-accent px-8 py-6 text-lg font-semibold text-white shadow-lg shadow-voxly-accent/20 transition-all duration-200 hover:bg-voxly-accent-hover active:scale-[0.98] min-h-[64px]"
        >
          <Play className="h-6 w-6 transition-transform group-hover:scale-110" />
          答题
        </button>
      </div>

      {/* 装饰性底部信息 */}
      <p className="text-xs text-voxly-text-dim">
        所有数据存储在本地浏览器
      </p>
    </div>
  )
}

export default HomePage
