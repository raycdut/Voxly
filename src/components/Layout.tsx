import { Outlet } from 'react-router-dom'

/** 应用布局：暗色主题容器 */
function Layout() {
  return (
    <div className="flex min-h-svh flex-col bg-voxly-bg">
      <main className="flex w-full max-w-6xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-8" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
