# SSP-FE (SSP管理系统前端)

这是一个基于 Vue 3 + TypeScript + Element Plus 构建的现代化管理系统前端项目。

## 技术栈

- **框架**: [Vue 3](https://vuejs.org/) (Composition API)
- **构建工具**: [Vite](https://vitejs.dev/)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **UI 组件库**: [Element Plus](https://element-plus.org/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/)
- **路由**: [Vue Router 4](https://router.vuejs.org/)
- **网络请求**: [Axios](https://axios-http.com/)
- **代码规范**: ESLint + Prettier

## 目录结构

```text
ssp-fe/
├── docker-compose.yml     # Docker 编排配置
└── frontend/
    ├── Dockerfile         # Docker 构建配置
    ├── nginx.conf         # Nginx 生产环境配置
    ├── src/
    │   ├── api/           # 接口请求
    │   ├── assets/        # 静态资源 (样式、图标)
    │   ├── components/    # 公共组件
    │   ├── layouts/       # 布局组件
    │   ├── router/        # 路由配置
    │   ├── stores/        # 状态管理
    │   ├── types/         # TS 类型定义
    │   ├── utils/         # 工具函数
    │   └── views/         # 页面视图
    └── index.html         # 入口 HTML
```

## 如何运行

### 使用 Docker (推荐)

只需一个命令即可启动整个项目：

```bash
docker compose up -d
```

启动后，在浏览器访问: [http://localhost:7080](http://localhost:7080)

### 本地开发

确保已安装 Node.js 18+ 和 pnpm/npm。

1. 进入项目目录:
   ```bash
   cd frontend
   ```

2. 安装依赖:
   ```bash
   npm install
   ```

3. 启动开发服务器:
   ```bash
   npm run dev
   ```

4. 访问: [http://localhost:7080](http://localhost:7080)

## 验证步骤

1. **登录页**: 访问根路径会自动重定向到 `/login`。使用默认账号 `admin` / `password123` 进行登录。
2. **仪表板**: 登录成功后进入首页，展示系统概览。
3. **响应式自适应**: 尝试调整浏览器窗口大小，观察左侧菜单和布局的变化。
4. **退出登录**: 点击右上角用户头像，选择“退出登录”返回登录页面。

## 基础建设特性

- [x] 全局样式变量配置 (CSS Variables)
- [x] Element Plus 主题定制
- [x] Axios 请求拦截器与统一错误处理
- [x] 基于 Meta 的动态布局切换 (Main/Login Layout)
- [x] 路由守卫与权限校验
- [x] Pinia 状态持久化封装
- [x] Docker 多阶段构建与 Nginx 优化配置
