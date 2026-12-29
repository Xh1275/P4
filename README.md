# WeChat Printer

本机运行的微信支付小票机打印工具：网页负责编辑和预览票面，本地 Node.js 服务负责调用打印接口、Telegram 和图床。服务默认只监听 `127.0.0.1`，不对局域网暴露。

## 界面预览

![WeChat Printer 小票编辑页面](docs/screenshot.jpg)

## 功能

- 文本打印：文字、放大文字、空行、图片、二维码、表格。
- 票面预览，支持开发者模式直接编辑请求 JSON。
- 图片处理：1:1 裁剪、缩放、伽马/对比度调整、透明背景处理、最高 576×576 Floyd–Steinberg 黑白化；可按纸宽百分比输出。
- 打印排版：网页预览支持 58mm/384 点与 80mm/576 点两种纸宽；二维码可用设备默认尺寸或转换成可调宽度的黑白图片；图片可选纸宽 25%/50%/75%/100%；文字可用打印机原生字体倍率，也可转为自动放大、铺满纸宽的黑白图片。
- Telegram 转发：私聊文字/图片/WebP sticker（可选 WebM），按消息顺序合并打印，识别粗体/斜体/链接（链接自动生成二维码）。
- 图床：支持 Imgchr、CloudFlare ImgBed。
- 打印保护：过滤已知无法打印的字符。
- 本地日志：控制台输出请求、打印、Telegram、图床与错误信息。

## 系统要求

- Node.js 18+
- 现代浏览器
- 已绑定微信收款设备的微信小票机
- 如需要处理 Telegram sticker 则需安装 `ffmpeg`（WebM 抽帧还需 `ffprobe`）

无 `package.json`，仅用 Node.js 内置模块，无需 `npm install`。

## 快速开始

说明：本轮提供的“Termux 稳定运行优化版”ZIP 包含最新修改。若你还没有把这版代码推送到自己的 GitHub 仓库，直接克隆上游仓库会得到上游版本，而不是本轮修改版；可先解压本轮 ZIP 运行，后续再按“Termux 更新与 GitHub 上传”章节上传到自己的仓库。

先克隆本仓库并进入项目目录：

```bash
git clone https://github.com/lemonno2333/WeChat-Printer.git
cd WeChat-Printer
```

**macOS**：双击 `start-local.command`，或：

```bash
node start-local.js
```

**Windows**：双击 `start-local.bat`，或：
```bat
node start-local.js
```

**Android / Termux**：首次安装依赖后，在项目目录运行：
```bash
bash start-termux.sh
```

启动后在手机浏览器访问 <http://127.0.0.1:4173>。Termux 不会尝试调用桌面浏览器，请手动打开链接。按 `Ctrl+C` 停止服务。也可以直接运行 `node server.js`。

Termux 首次准备：
```bash
pkg update && pkg upgrade
pkg install nodejs-lts git unzip
node --version
git --version
```

若仓库提示找不到 `nodejs-lts`，可尝试 `pkg install nodejs git unzip`。项目要求 Node.js 18 或更高版本；无需运行 `npm install`。

Termux 中运行项目时建议让 Termux 保持在前台。Android 省电策略可能暂停后台进程；需要长时间监听 Telegram 时，请在系统设置中允许 Termux 后台运行/不受电池优化限制。

若 macOS 阻止脚本运行：`chmod +x start-local.command`。

## 第一次使用

1. “文本打印”的“设备与接口”中填写设备 SN、SID 和 `account_type`；三项都必填。
2. 也可以点击“从 JSON 导入”，粘贴包含这三项的请求 JSON，自动保存并选中设备。
3. 添加对应节点，检查预览，点击“发送打印”即可。
4. 如需 Telegram 转发：在“消息监听”填写 Bot Token；设备 SN、SID 和 `account_type` 会复用“文本打印”中的唯一 `device`，点击“开始监听”即可。
5. 如需打印 Telegram 图片/sticker：确认“图床设置”可用。

设备和 Telegram 配置可存浏览器，也可在设置中切换为项目目录下的 `config.json`。

首次使用本地配置时，可复制示例并替换其中的占位值：

```bash
cp config.example.json config.json
```

`config.json` 可能包含 Bot Token、代理地址和图床凭据，请勿提交或分享；`config.example.json` 仅包含示例占位值。 `.gitignore` 已排除 `config.json`、`.env`、Telegram 管理数据、缓存、日志和运行输出。上传 GitHub 前仍应执行 `git status --short` 检查暂存内容；不要把设备 SID、Bot Token、代理账号或图床密钥提交到公开仓库。

示例中的 `device` 是唯一设备配置，包含 SN、SID 和 `accountType`；文本打印、设备保存入口和 Telegram 会复用这组信息，`savedDevices` 以及 `telegram` 下的设备字段不再单独保存。JSON 不支持注释，因此示例中的 `__说明` 字段用于文字说明，程序会忽略它。

## Termux 更新与 GitHub 上传

在 Termux 中更新项目时，先备份本地配置（`config.json`）和 Telegram 数据（`.telegram-admin.json`），再拉取或覆盖项目代码。若项目是通过 Git 克隆的：

```bash
git pull --ff-only
bash check.sh
bash start-termux.sh
```

如果你已经在本地修改代码并准备上传到自己的 GitHub 仓库，先确认仓库根目录正确，再运行：

```bash
git status --short
git add .
git status --short
git commit -m "Improve Termux startup and printer workflow"
git push
```

第一次上传到自己的新仓库时，需要先在 GitHub 创建一个空仓库，再设置远程地址：

```bash
git init -b main
git config --global user.name "你的 GitHub 用户名"
git config --global user.email "你的 GitHub 邮箱或 noreply 邮箱"
git add .
git status --short
git commit -m "Initial WeChat Printer setup"
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

若 GitHub 要求密码，不能使用 GitHub 登录密码；请按 GitHub 提示使用个人访问令牌（Token）或 SSH 密钥。不要把 Token 写进命令 URL、脚本或 README。

注意：如果 `config.json` 等敏感文件以前已经被 Git 跟踪，仅添加 `.gitignore` 不会自动停止跟踪。请检查 `git status` 和 `git ls-files config.json .env .telegram-admin.json`；若有输出，先确认文件不含需要保留在仓库的公开内容，再用 `git rm --cached 文件名` 将其从版本控制中移除。

## 日志

日志只输出到控制台，不写入本地文件，且不记录查询参数。级别：`INFO`（正常事件）、`WARN`（过滤/限流/非 2xx）、`ERROR`（网络/图床/打印/Telegram 异常）。

## Telegram 监听

普通消息仅处理私聊文字与图片/sticker；群聊和频道会被忽略。配置了 `telegram.adminUserIds` 后，管理员还可以通过私聊指令查看用户、调整限流和管理黑名单。

- 500ms 内的连续消息合并为一批，按 Telegram 消息顺序排列（文字在前则先文字后图，反之亦然），caption 直接打印在图片下方。
- 可限制单批字数、每用户每分钟任务数，并自定义打印中/完成/失败/过滤/限流的回复文案。
- 图片统一缩放到 280×280 白底画布后黑白化；WebM sticker 可选取首帧/第二帧/倒数第二帧/末帧。
- 相同媒体按 `file_unique_id` 缓存处理结果，避免重复处理。Imgchr 默认缓存 7 天；ImgBed 缓存天数可配置（`0` 为永不过期）。

### Telegram 管理员指令

管理员 ID 使用 Telegram 数字 `user_id`，可在网页“消息监听 → 回复与限制”的管理员字段中填写，也可以写入 `config.json` 的 `telegram.adminUserIds` 数组或使用环境变量 `TELEGRAM_ADMIN_USER_IDS`（多个 ID 用逗号分隔）。给 Bot 发送 `/whoami` 可以查看自己的 ID，再将 ID 配置为管理员后重启或重新开始监听。

管理员指令仅在私聊生效，并且不会进入打印队列：

```text
/help                         查看帮助
/users [recent|blocked]       查看用户
/user <用户ID>                查看用户详情
/messages <用户ID>            查看最近消息和处理结果
/limits                       查看全局限流
/limit <用户ID> rpm <数值> [时长]
/limit <用户ID> chars <字数> [时长]
/limit <用户ID> reset         恢复全局限制
/blacklist                    查看黑名单
/block <用户ID> [时长] [原因]  封禁用户（默认永久，时长如 2h/7d）
/unblock <用户ID>              解除封禁
/status                       查看监听、队列和统计
/logs [failed|limited|user <用户ID>] 查看日志
```

用户资料、最近消息、单用户限制、黑名单和管理员审计记录保存在服务端的 `.telegram-admin.json`，与浏览器或本地配置保存模式无关。该文件可能包含用户消息预览，请不要提交到版本库或分享；消息和审计记录会自动限制数量。

## 图床配置

**Imgchr**：无需凭据，需能访问 `imgchr.com`。

**CloudFlare ImgBed**：需填写根地址，可选配置 API Token、上传认证码、上传渠道、缓存天数、自动删除过期图片（需 Token 具备 `upload`+`delete` 权限）。

## 图片打印

图片可以本地上传，也可以直接填写在线 URL。网页本地上传后会自动生成最高 576×576 Floyd–Steinberg 热敏黑白预览，可返回调整裁剪，并实时调整伽马、对比度和黑色浓度（阈值）；确认后根据当前纸宽和节点宽度百分比生成黑白 PNG。在线 URL 也会在发送打印前经本地图片代理读取、黑白化并按所选纸宽缩放，不会绕过宽度设置。处理后的 PNG 上传图床，再将图床直链交给打印服务。

打印预览可选择常见有效打印宽度：58mm 的 360/384/416 点，或 80mm 的 512/576 点（默认 384 点）。图片可设置纸宽的 25%/50%/75%/100%；二维码默认按整纸宽生成高分辨率黑白图片，并保留扫码所需的四模块白色静区；也可以选择 50%/75% 或设备原生默认尺寸。二维码使用图片方式时，打印前生成对应点阵并上传图床；选“设备默认尺寸”才使用原生 `icon.type = 1`。普通文字增加左/中/右对齐及横向、纵向 0/1/2 倍率；需要更大版面时，可切换为“铺满纸宽（图片）”，网页会根据纸宽和文字长度自动选择字号、换行并生成黑白图片，再上传图床打印。

纸宽点数必须按打印机说明书中的“有效打印宽度/点数”选择；同一纸宽下不同机型也可能使用不同点数。上述数值是常见选项，不代表所有机型都支持。网页预览用于估算版面，最终尺寸和二维码可扫性仍需用实际设备打印校准。Telegram 图片/sticker 的处理流程保持独立，不受网页端纸宽和图片设置影响。

## 开发者模式

可直接编辑打印请求 JSON；发送前校验根节点、`device_sn`、`sid` 和 `account_type`。

约束：表格最多 16 列且每行列数固定（不支持合并单元格/跨列）；文字用 `text.column[].value`；放大文字/表格支持 `height`/`width` 的 0/1/2 倍率。开发者模式直接编辑 JSON 时仍由用户自行决定节点格式；普通界面的二维码选择设备默认尺寸时使用原生 `icon.type = 1`（尺寸由设备决定），选择 50%/75%/铺满纸宽时会转换为图片 `icon.type = 3`；普通文字可切换为整纸宽的位图文字。已知无法打印字符会统一过滤。

## 配置与运行时文件

| 文件 | 说明 |
| --- | --- |
| `config.json` | 本地配置文件，可能含 Bot Token、代理地址、图床凭据（明文，切勿提交或分享）。 |
| `config.example.json` | 可复制使用的本地配置示例，不含真实凭据；`__说明` 字段包含使用提示。 |
| `.sticker-cache.json` | Telegram 图片/sticker 处理结果缓存。 |
| `.telegram-admin.json` | Telegram 管理员数据、用户资料、消息预览、单用户限制、黑名单和审计记录；包含隐私数据，切勿提交或分享。 |
| `output/` | 已有输出目录，非运行必需。 |

## 环境变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `HOST` | `127.0.0.1` | 监听地址（非必要不要改为 `0.0.0.0`）。 |
| `PORT` | `4173` | 监听端口。 |
| `WECHAT_PRINTER_FFMPEG` | `ffmpeg` | FFmpeg 路径。 |
| `WECHAT_PRINTER_FFPROBE` | `ffprobe` | FFprobe 路径。 |
| `TELEGRAM_ADMIN_USER_IDS` | 空 | Telegram 数字管理员 ID，多个 ID 用逗号分隔；可替代配置文件中的 `adminUserIds`。 |

## 开发与测试

项目提供检查脚本，会先检查所有 JavaScript 文件语法，再运行所有 `*.test.js` 测试：

```bash
bash check.sh
```

也可以手动运行：
```bash
for file in ./*.js; do node --check "$file" || exit 1; done
for test in ./*.test.js; do node "$test" || exit 1; done
```

Termux 推荐使用 `bash check.sh`。脚本只使用 Node.js 内置功能，不需要安装 npm 依赖。

## HTTP 接口

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| `GET` | `/` | 网页界面 |
| `POST` | `/api/print?sid=...` | 转发打印请求 |
| `GET/POST/DELETE` | `/api/config` | 读取/保存/清除本地配置 |
| `POST` | `/api/image-host/upload` | 上传处理后的图片 |
| `POST` | `/api/settings/image-host` | 更新图床设置 |
| `POST` | `/api/telegram/start` | 开始 Telegram 监听 |
| `POST` | `/api/telegram/stop` | 停止监听 |
| `GET` | `/api/telegram/status` | 监听状态与日志 |
| `GET` | `/api/telegram/blacklist` | 查看封控用户 |
| `DELETE` | `/api/telegram/blacklist/:userId` | 解除封控 |
| `GET` | `/api/image?url=...` | 图片预览代理 |

本地 HTTP 接口仍仅供本机网页使用；Telegram 管理员指令通过数字 `user_id` 白名单认证，不要把 Bot Token、设备 SID 或图床凭据放进管理员回复。

## 故障排查

- **端口占用**：`PORT=4174 node start-local.js`
- **页面打不开**：确认终端出现 `local app is running`，手动访问对应端口
- **打印失败**：查看终端 `打印接口请求失败`/`打印失败` 日志，在开发者模式检查 HTTP 状态与响应体；重点排查 SN/SID/网络
- **Telegram 无法连接**：检查 Bot Token、SN、SID、API 地址、代理；`开始监听` 会先校验 Token（`getMe`），轮询失败会显示重试与错误原因
- **sticker 处理失败**：终端运行 `ffmpeg -version` / `ffprobe -version` 确认已安装，或用环境变量指定路径

## 项目结构

```text
.
├── index.html
├── styles.css
├── app.js
├── server.js
├── printable-text.js
├── telegram-layout.js
├── print-response.js
├── start-local.js
├── start-local.command
└── start-local.bat
```

## 延伸阅读

如果想了解小票机更详细的打印能力范围，可以移步至[微信小票机 P4 的不完全折腾笔记](https://lemonno.xyz/archives/P4.html)。

## 许可证

本项目采用 [MIT License](LICENSE)。
