# Voxly — 调查问卷 Web App

> 一款单机运行的调查问卷应用，支持触摸屏。一个人作答 → 显示成绩 → 下一个人点"重置"继续。管理员在同一应用内编辑题目。

![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-blue)
[![Survey](https://img.shields.io/badge/GitHub-survey-2ea44f?logo=github)](https://github.com/topics/survey)
[![Quiz](https://img.shields.io/badge/GitHub-quiz-2ea44f?logo=github)](https://github.com/topics/quiz)
[![React](https://img.shields.io/badge/GitHub-react-2ea44f?logo=github)](https://github.com/topics/react)
[![TypeScript](https://img.shields.io/badge/GitHub-typescript-2ea44f?logo=github)](https://github.com/topics/typescript)
[![Touch Screen](https://img.shields.io/badge/GitHub-touch--screen-2ea44f?logo=github)](https://github.com/topics/touch-screen)

## 截图

<!-- TODO: add screenshot -->

## 功能

- **4 种题型**：单选题、多选题、拖拽选择题、九宫格排序题
- **题目编辑器**：拖拽排序、JSON 导出/导入、实时预览
- **触摸屏优化**：大按钮（≥48px）、@dnd-kit 拖拽、锁定缩放
- **自动评分**：每题独立计分，支持比例评分（拖拽/九宫格）
- **数据持久化**：localStorage 保存，刷新不丢
- **暗色主题**：统一深色 UI

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 运行测试
pnpm test run

# 生产构建
pnpm build

# 预览构建产物
pnpm preview
```

## 测试

```bash
# 运行所有测试
pnpm test run

# 监听模式
pnpm test:watch

# 覆盖率报告
pnpm test:coverage
```

## 技术栈

| 层       | 选型                                           |
| -------- | ---------------------------------------------- |
| 框架     | Vite + React 19 + TypeScript                   |
| 样式     | Tailwind CSS v4                                |
| 拖拽     | @dnd-kit (core / sortable / utilities)         |
| 路由     | React Router v7                                |
| 图标     | lucide-react                                   |
| 持久化   | localStorage                                   |
| 测试     | Vitest + @testing-library/react + jsdom        |

## 项目结构

```
src/
├── components/        # UI 组件
│   ├── DragSelectCard.tsx
│   ├── GridSortCard.tsx
│   ├── Layout.tsx
│   ├── MultipleChoiceCards.tsx
│   ├── NavButtons.tsx
│   ├── ProgressBar.tsx
│   ├── QuestionRenderer.tsx
│   ├── QuestionReviewList.tsx
│   ├── ResetButton.tsx
│   ├── ScoreSummary.tsx
│   └── SingleChoiceCard.tsx
├── lib/               # 工具函数 & 业务逻辑
│   ├── __tests__/
│   ├── scoring.ts
│   ├── storage.ts
│   └── utils.ts
├── pages/             # 路由页面
│   ├── AdminPage.tsx
│   ├── HomePage.tsx
│   ├── QuizPage.tsx
│   └── ResultsPage.tsx
├── types/             # TypeScript 类型
│   └── survey.ts
├── App.tsx
├── index.css
└── main.tsx
```

## 开源协议

[MIT](LICENSE)
