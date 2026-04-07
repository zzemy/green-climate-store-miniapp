# 绿色低碳公益电商小程序

这是一个面向**绿色消费、气候行动、公益传播**的电商小程序基础项目，基于 **Next.js 16**、**React 19**、**Tailwind CSS v4**、**shadcn/ui**，并保留了 **Tauri 2** 桌面端外壳能力。

[English Documentation](./README.md)

## 项目定位

适合作为以下方向的基础仓库：

- 低碳生活方式商品商城
- 气候行动主题文创售卖
- 公益机构联名活动页/商城
- 展示减碳、捐赠、参与成效的数据化页面

## 技术栈

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Jest + Testing Library
- Tauri 2

## 快速开始

```bash
pnpm install
pnpm dev
```

浏览器访问：`http://localhost:3000`

## 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动 Next.js 开发环境 |
| `pnpm build` | 构建 Web 并导出静态文件 |
| `pnpm start` | 启动生产环境服务 |
| `pnpm lint` | 运行 ESLint |
| `pnpm test` | 运行 Jest 测试 |
| `pnpm test:ci` | 用串行模式运行测试，适合 CI |
| `pnpm test:coverage` | 生成覆盖率报告 |
| `pnpm tauri:dev` | 启动 Tauri 桌面开发模式 |
| `pnpm tauri:build` | 构建桌面应用 |

## 目录结构

```text
app/                Next.js 页面、布局、全局样式
components/ui/      可复用 UI 组件
lib/                公共工具函数
public/             静态资源
src-tauri/          Tauri 桌面端壳层
```

## 环境变量

本地开发请使用 `.env.local`：

```env
NEXT_PUBLIC_APP_NAME=Green Climate Store
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

只有 `NEXT_PUBLIC_*` 变量会暴露到前端。

## 当前初始化进度

- [x] Next.js 16 + React 19 基础脚手架
- [x] Tailwind CSS v4 与 shadcn/ui 初始化
- [x] 绿色公益电商首页基础视觉
- [x] Jest 单元测试环境
- [x] Tauri 桌面壳工程
- [ ] 商品列表、购物车、下单、捐助、个人中心等业务模块
- [ ] 后端接口与数据层接入
- [ ] 真实公益成效/减碳数据看板

## 说明

- `next.config.ts` 已启用静态导出，方便 Tauri 生产构建读取 `out/`。
- `src-tauri/tauri.conf.json` 已指向前端导出目录。
- 敏感配置请放在 `.env.local`，不要提交 `.env*`。
      "fullscreen": false                  // 全屏启动
    }]
  }
}
```

### 路径别名

在 `components.json` 和 `tsconfig.json` 中配置：

```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

可用别名：

- `@/components` → `components/`
- `@/lib` → `lib/`
- `@/ui` → `components/ui/`
- `@/hooks` → `hooks/`
- `@/utils` → `lib/utils.ts`

### Tailwind CSS 配置

项目使用 Tailwind CSS v4，具有以下特性：

- 使用 CSS 变量进行主题化（在 `app/globals.css` 中定义）
- 通过 `class` 策略支持暗色模式
- 使用 CSS 变量的自定义调色板
- shadcn/ui 样式系统

## 生产构建

### 构建 Web 应用

```bash
# 构建静态导出
pnpm build

# 输出目录：out/
# 将 out/ 目录部署到任何静态托管服务
```

构建会在 `out/` 目录中创建一个静态导出，已针对生产环境进行优化。

### 构建桌面应用

```bash
# 为当前平台构建
pnpm tauri build

# 输出位置：
# - Windows: src-tauri/target/release/bundle/msi/
# - macOS: src-tauri/target/release/bundle/dmg/
# - Linux: src-tauri/target/release/bundle/appimage/
```

构建选项：

```bash
# 为特定目标构建
pnpm tauri build --target x86_64-pc-windows-msvc

# 使用调试符号构建
pnpm tauri build --debug

# 不打包构建
pnpm tauri build --bundles none
```

## 部署

### Web 部署

#### Vercel（推荐）

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Vercel](https://vercel.com/new) 上导入项目
3. Vercel 会自动检测 Next.js 并部署

#### Netlify

```bash
# 构建命令
pnpm build

# 发布目录
out
```

#### 静态托管（Nginx、Apache 等）

1. 构建项目：`pnpm build`
2. 将 `out/` 目录上传到您的服务器
3. 配置服务器以提供静态文件

### 桌面部署

#### Windows

- 分发 `src-tauri/target/release/bundle/msi/` 中的 `.msi` 安装程序
- 用户运行安装程序以安装应用

#### macOS

- 分发 `src-tauri/target/release/bundle/dmg/` 中的 `.dmg` 文件
- 用户将应用拖到应用程序文件夹
- **注意**：对于 App Store 之外的分发，您需要使用 Apple 开发者证书对应用进行签名

#### Linux

- 分发 `src-tauri/target/release/bundle/appimage/` 中的 `.AppImage`
- 用户使其可执行并运行：`chmod +x app.AppImage && ./app.AppImage`
- 替代格式：`.deb`（Debian/Ubuntu）、`.rpm`（Fedora/RHEL）

#### 代码签名（生产环境推荐）

- **Windows**：使用代码签名证书
- **macOS**：需要 Apple 开发者账户和证书
- **Linux**：可选，但建议用于分发

详细说明请参见 [Tauri 分发指南](https://tauri.app/v1/guides/distribution/)。

## 开发工作流

### 典型开发周期

1. **启动开发服务器**

   ```bash
   pnpm dev  # 用于 Web 开发
   # 或
   pnpm tauri dev  # 用于桌面开发
   ```

2. **进行更改**
   - 编辑 `app/`、`components/` 或 `lib/` 中的文件
   - 更改会在浏览器/桌面应用中自动重新加载

3. **添加新组件**

   ```bash
   pnpm dlx shadcn@latest add [component-name]
   ```

4. **检查代码**

   ```bash
   pnpm lint
   ```

5. **构建和测试**

   ```bash
   pnpm build  # 测试 Web 构建
   pnpm tauri build  # 测试桌面构建
   ```

### 最佳实践

- **代码风格**：遵循 ESLint 规则（`pnpm lint`）
- **提交**：使用约定式提交（feat:、fix:、docs: 等）
- **组件**：保持组件小而可复用
- **状态**：使用 Zustand 管理全局状态，使用 React hooks 管理局部状态
- **样式**：使用 Tailwind 工具类，尽可能避免自定义 CSS
- **类型**：利用 TypeScript 实现类型安全

## 故障排除

### 常见问题

**端口 3000 已被占用**

```bash
# 终止使用端口 3000 的进程
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

**Tauri 构建失败**

```bash
# 检查 Tauri 环境
pnpm tauri info

# 更新 Rust
rustup update

# 清理构建缓存
cd src-tauri
cargo clean
```

**模块未找到错误**

```bash
# 清除 Next.js 缓存
rm -rf .next

# 重新安装依赖
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 了解更多

### Next.js 资源

- [Next.js 文档](https://nextjs.org/docs) - 了解 Next.js 功能和 API
- [学习 Next.js](https://nextjs.org/learn) - 交互式 Next.js 教程
- [Next.js GitHub](https://github.com/vercel/next.js) - Next.js 仓库

### Tauri 资源

- [Tauri 文档](https://tauri.app/) - Tauri 官方文档
- [Tauri API 参考](https://tauri.app/v1/api/js/) - JavaScript API 参考
- [Tauri GitHub](https://github.com/tauri-apps/tauri) - Tauri 仓库

### UI 和样式

- [shadcn/ui](https://ui.shadcn.com/) - 组件库文档
- [Tailwind CSS](https://tailwindcss.com/docs) - Tailwind CSS 文档
- [Radix UI](https://www.radix-ui.com/) - Radix UI 原语

### 状态管理

- [Zustand](https://zustand-demo.pmnd.rs/) - Zustand 文档

## 贡献

欢迎贡献！请遵循以下步骤：

1. Fork 仓库
2. 创建功能分支（`git checkout -b feature/amazing-feature`）
3. 提交更改（`git commit -m 'feat: add amazing feature'`）
4. 推送到分支（`git push origin feature/amazing-feature`）
5. 打开 Pull Request

## 许可证

本项目是开源的，采用 [MIT 许可证](LICENSE)。

## 支持

如果您遇到任何问题或有疑问：

- 查看[故障排除](#故障排除)部分
- 查阅 [Next.js 文档](https://nextjs.org/docs)
- 查阅 [Tauri 文档](https://tauri.app/)
- 在 GitHub 上提出 issue
