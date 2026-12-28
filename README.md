<p align="center">
  <img src="docs/brand/png/Nexora-Wordmark-Horizontal.png" alt="NEXORA 格界" width="520">
</p>

<p align="center">
  <a href="https://github.com/sincalanon/NEXORA/actions/workflows/ci.yml"><img src="https://github.com/sincalanon/NEXORA/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-3268F5.svg" alt="MIT"></a>
  <img src="https://img.shields.io/badge/python-3.11+-16B8F3.svg" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/内核-Camoufox-7652E8.svg" alt="Camoufox">
</p>

**简体中文** · [English](README.en.md) · [Русский](README.ru.md)

# NEXORA 格界 · 浏览器环境工作台

NEXORA（格界）是一款可自托管、开源的本地多账号浏览器环境管理工具，基于
[Camoufox](https://github.com/daijro/camoufox) 内核。它可以替代 AdsPower、Dolphin、
Multilogin、GoLogin 等商业工具，数据完全掌握在自己手里。

每个配置就是**一台长期存在的“电脑”**：每次启动都使用同一套指纹，并保留各自的
Cookie、存储和历史记录。一月份用它登录的账号，到六月份看起来仍然是同一台设备。

界面默认简体中文，可在左下角切换为 English / Русский。

## 主要功能

- **配置即固定设备**：首次启动时生成并保存指纹，此后每次启动都原样复用；地理位置、
  时区和 WebRTC 跟随代理动态变化。
- **真实设备指纹**：可从 Camoufox 采集自真实设备的 312 套指纹中创建配置。
- **配置与分组**：新建、编辑、克隆、删除、搜索、筛选、批量操作，按客户或用途分组。
  克隆默认生成新设备，避免两个配置共用一套指纹。
- **浏览器控制**：按配置启动/停止浏览器，手动关闭窗口也会被识别并清理会话。
- **定时任务**：定时打开配置（养号），自动保持浏览器版本更新。
- **代理检测**：支持 HTTP / HTTPS / SOCKS，设置 `CPM_SECRET_KEY` 后代理密码加密存储；
  “检测代理”会显示真实出口 IP、国家、延迟，并提示时区与出口国家是否矛盾。
- **代理库**：保存命名代理、批量导入、按顺序预览分配，或一次分配给多个配置。
- **多用户与权限**：默认仅监听本机；可设置 `CPM_API_KEY`，或用
  `camoufox-pm user add` 创建账号，启用登录、角色（操作员/只读）与操作日志。
- **加密设备同步（实验性）**：通过自托管中继在受信任设备间交接已关闭的配置。
- **配置迁移**：将指纹与浏览器数据一起导出为单个归档，在另一台电脑上导入。
- **Cookie 导入导出**：支持 JSON 与 Netscape 格式，带校验、合并/替换和替换前备份。
- **模板与扩展**：复用浏览器设置批量生成配置，管理本地 Firefox 扩展。
- **标签与保存视图**、**回收站**、**自动备份与更新恢复**。

## 安装与运行

### 桌面版（推荐）

在 [Releases](https://github.com/sincalanon/NEXORA/releases/latest) 的 **Assets** 中下载：

| 系统 | 文件 |
| --- | --- |
| Windows 10/11（64 位） | `camoufox-pm-windows-x86_64-setup.exe` |
| macOS Apple Silicon | `camoufox-pm-macos-arm64.dmg` |
| macOS Intel | `camoufox-pm-macos-x86_64.dmg` |
| Ubuntu 22.04+ / Debian（64 位） | `camoufox-pm-linux-x86_64.deb` |

安装包未做代码签名，首次运行时系统可能弹出安全提示，选择“仍要运行”即可。
首次启动会自动下载 Camoufox 浏览器内核。

### 从源码运行（开发者）

需要 [uv](https://docs.astral.sh/uv/) 与 Node.js 20.9+（uv 会自动管理 Python）。

```bash
git clone https://github.com/sincalanon/NEXORA.git
cd NEXORA
uv sync --extra desktop
uv run python scripts/build_webui.py
uv run python -m camoufox_pm.desktop
```

想在浏览器标签页里使用而不是桌面窗口：`uv run camoufox-pm`，然后打开显示的地址。

打包桌面版：`uv sync --extra build` 后执行 `uv run python scripts/build_desktop.py --package`。

### Docker

```bash
docker compose up      # 然后打开 http://localhost:8000
```

## 开发与测试

```bash
uv run ruff check src tests
uv run pytest -m "not browser"    # 快速测试
cd web && npm ci && npm test && npm run lint
```

更多文档见 [docs/](docs/)（英文），品牌资产见 [docs/brand/](docs/brand/)。

## 许可与致谢

本项目基于 MIT 协议发布。NEXORA 衍生自开源项目
[Camoufox Profile Manager](https://github.com/polyackiy/camoufox-profile-manager)
（MIT，© 2026 Camoufox Profile Manager Contributors），浏览器内核为
[Camoufox](https://github.com/daijro/camoufox)。原版权声明保留在 [LICENSE](LICENSE) 中。

请遵守所在地法律法规及各平台服务条款，合法合规使用本工具。
