# 贡献指南

感谢你对 Voxly 的关注！以下是贡献流程。

## 报告问题

- 使用 GitHub Issues 提交 bug 或 feature request
- 请清晰描述复现步骤和环境

## 提交代码

1. Fork 本仓库
2. 创建功能分支：`git checkout -b feat/your-feature`
3. 遵循现有代码风格
4. 确保所有测试通过：`pnpm test run`
5. 确保构建通过：`pnpm build`
6. 提交 PR 到 `main` 分支

## 开发命令

```bash
pnpm dev          # 启动开发服务器
pnpm test run     # 运行测试
pnpm test:watch   # 监听模式
pnpm test:coverage # 覆盖率报告
pnpm build        # 生产构建
pnpm preview      # 预览构建产物
pnpm lint         # TypeScript 类型检查
```

## 代码规范

- 使用 TypeScript 严格模式
- 组件函数使用 `function ComponentName()` 命名导出
- CSS 使用 Tailwind CSS v4
- 新增功能需编写测试
