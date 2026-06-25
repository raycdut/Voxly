# 变更日志

## [1.0.3] - 2026-06-25

### 开源产品就绪度改进

- README.md：添加项目简介、功能列表、快速开始、项目结构和许可证
- LICENSE：MIT 协议
- GitHub Actions CI：配置 Node 20/22 矩阵构建与测试
- 无障碍：添加 `prefers-reduced-motion` 减少动效支持、`:focus-visible` 键盘焦点指示器、`color-scheme: dark` 声明
- 评分健壮性：`scoreQuestion` 添加 `default` 分支处理未知题型，`points` 负值保护
- 存储健壮性：`isStorageAvailable()` 检测 localStorage 可用性，所有写操作加 `try/catch`
- 组件测试：新增 ProgressBar、NavButtons、ResetButton、ScoreSummary 共 13 个组件测试
- 评分测试：补充未知题型、points=0、空 correctAnswer 边界测试
- TypeScript 类型：删除未使用的 `arraysEqual` 函数，消除编译警告
- 测试基础设施：创建 `src/test/setup.ts`，配置 `setupFiles` 和 `coverage`
- Vite 分包：`manualChunks` 分离 dnd-kit/router/icons
- index.html：补充 SEO meta、OG 标签、theme-color
- package.json：补充 `description`、`keywords`、`repository`、`bugs`、`homepage`，添加 `test:coverage` 和 `preview` 脚本
- CONTRIBUTING.md：贡献指南
- .nvmrc：锁定 Node 版本

### 测试
- 总测试数从 23 增至 42 个
- 测试覆盖：组件渲染 + 交互 + 评分边界 + localStorage 异常

## [1.0.2] - 2026-06-25

### 优化
- 重构 `/admin` 页面排版，降低过度装饰，统一卡片、表单和按钮的视觉节奏
- 放宽全局布局最大宽度，改善后台编辑器左右栏的横向空间
- 简化题目列表项、顶部工具栏和编辑区层级，提升整体协调性

## [1.0.1] - 2026-06-25

### 优化
- 题目编辑器左侧列表添加 `max-height` + 滚动，支持大量题目场景
- 九宫格题型新增图片 URL 配置，答题时自动切成 3×3 切片显示
- GridSortCard 支持 `imageUrl` 属性，有图片时显示切片而非纯色块
- 补充缺失的函数级别 JSDoc 注释

## [1.0.0] - 2026-06-24

### 新增
- 完整实现 Voxly 调查问卷 Web App
- 首页：选择"出题"或"答题"模式
- 题目编辑器（/admin）：支持 4 种题型增删改、拖拽排序、导出/导入 JSON
  - 所有题型均支持正确答案配置
  - 单选/多选：选项旁 ○/□ 按钮切换正确答案
  - 拖拽选择：独立"正确答案顺序"配置区，可拖拽排序调整顺序
  - 九宫格：显示正确答案说明 [0,1,2,3,4,5,6,7,8]
- 答题页（/quiz）：触摸屏优化，支持单选/多选/拖拽选择/九宫格排序
- 成绩页（/results）：评分汇总、题目回顾、错题高亮
- 深色主题 UI，使用 Tailwind CSS v4 + 自定义设计系统
- localStorage 持久化问卷数据和作答记录
- @dnd-kit 拖拽交互（题目排序、九宫格、拖拽选择）
- 重置确认对话框防误触
- viewport 锁缩放，触摸屏优化

### 技术栈
- Vite + React 19 + TypeScript
- Tailwind CSS v4 (Vite Plugin)
- React Router v7
- @dnd-kit (core, sortable, utilities)
- lucide-react (图标)
- Vitest + Testing Library (测试)

### 测试
- 评分逻辑测试：23 个单测覆盖所有题型和评分规则
- 存储工具测试：localStorage 读写、异常处理
