# Gilt & Guile 交接

在六幅原创插画中找出 57 处赝品破绽。两侧联动放大镜、红墨印和倒计时让每幅画都能反复挑战。

**状态**　游戏、四张成品图和本地测试已完成。未完成官方提交预检，未上传、登录、推送、签名或对外提交。

## 本地运行

Windows 双击项目根目录的 Play.cmd，保持命令窗口开启。也可以用 Node 24 在根目录运行 `node serve.ts`，用桌面 Chrome 打开 http://localhost:8080/ 。Enter 开始，点任一画面，H 提示，长按 Z 放大，P 暂停，M 静音，Esc 选关。方向键或 WASD 移动准星，F 或 Enter 确认。最佳分数和星级存在本地。截图模式不访问存档。

| 案卷 | 场景 | 处数 | 秒数 |
|---|---|---:|---:|
| 01 | Saltwater Bakery 海边面包店 | 9 | 150 |
| 02 | The Orchid House 兰花温室 | 9 | 140 |
| 03 | Midnight Express 夜行列车 | 9 | 130 |
| 04 | Pearl Station 海底站 | 10 | 120 |
| 05 | The Star Keeper 天文阁楼 | 9 | 105 |
| 06 | Borrowed Time 钟表工坊 | 11 | 95 |

## GitHub About

Inspect six illustrated forgeries and uncover 57 differences with paired magnifiers, ink seals and a ticking clock. An offline Canvas game with original Web Audio.

## 本地检查和限制

- `node tools/verify.mjs` 的五项自查通过。游戏目录含 29 个条目，28 个游戏文件共 53,018 字节。所有模块均可解析，所有资源均在本地。四图均为 1280×800 的 JPEG，顺序大小为 239,772、225,050、231,652、220,603 字节。人工检查了原尺寸和 360×225 缩略图。两次运行原版 main.ts 均不到一秒，输出逐字节一致，合计 2,249,809 字节，dossier.json 为 1,279,714 字节，独立重建一致。main.ts、serve.ts、vendor/makefun-game.ts、LICENSE 与套件逐一核对哈希一致。
- `node tools/serve-check.mjs` 启动原版 serve.ts，回环读取全部 28 个文件，MIME 和字节一致。游戏本身没有远程资源和请求代码。按 CSS 计算，1366×768 和 1920×1080 下画布分别为 1228.8×768 和 1728×1080。输入测试覆盖两种缩放。未在真实桌面窗口测量滚动条，未完成 Chrome 控制台及网络面板的零请求实测，音频未试听。
- `node tools/state-test.mjs` 与 `node tools/input-test.mjs` 通过。覆盖双侧判定、距离和点击半径、倒计时、连击、提示、存档拒绝、固定截图状态，以及从标题到全通和重玩的输入模拟。
- Windows 兼容测试 `./tools/windows-check.ps1` 通过。用自写脚本将同一份绘图和交互代码转换为系统 MSHTML 浏览器引擎支持的语法，补足旧版 Canvas 路径接口。由该引擎运行六关实际画布和输入处理函数，测试错点、提示、键盘命中、暂停、静音开关、超时重试、总评与重玩。两侧以 1200×1112 离屏渲染，每处超过 200 个明显变化像素，最少 372 个，标注范围外差异为零。四张图直接取自浏览器内固定状态的画布，未修图或拼贴。
- Chrome 和 Edge 调试连接出现 `Target crashed` 或 `Runtime.enable` 超时。中断前曾通过临时 Chrome 关闭其内部沙箱进行部分像素测试，恢复后已移除此选项，未更改系统权限。最终截图来自上述兼容引擎，字体和抗锯齿可能与 Chrome 有别。保留原生 CDP 脚本 tools/shoot.mjs、tools/diff-check.mjs、tools/play.mjs，但未取得最终版 Chrome 全套通过结果。
- 主仓库 .git 只读，写入 index.lock 被拒，自动审批请求失败。本地提交在独立的 gallery-history.git 中，分支 main，工作树仍为原项目。未重置、替换或写入原 .git。忽略目录 out 内有开发临时数据，包含一个清理审批失败的 Edge 测试目录。不要把工作区整体另行打包。
- 会话仅按当前会话与指定父会话限定范围，预演关闭自动发现和关联收集。授权记录含私有指令元数据和疑似敏感字段，无法确保原始记录安全，且交接模式要求的原始提示词未独立核实。按用户要求跳过打包，不生成 transcripts.tar.gz 或虚构 BUNDLE_ARGS.txt。未执行依赖该包的官方 check，不能确认提交资格。仓库公开性、归属、创建时间、是否包含指定提交、是否与其他参赛作品重复及最终评分须由网站核验。

## 两轮复盘

1. 对比简单几何找不同，密集插画可能输在左右身份难分、镜片覆盖墨印和提示重复。这轮加了原作与赝品铭牌，让圈记保持在镜片上方，并让提示优先轮换有线索的象限。首版提交 f790aa1526b0822905591646cc5f6dc172e6c668，第一轮提交 d4dec5d372d60ed432f6adf7fbaebe872282fdf4。
2. 缩小后容易输在细节被遮挡、后期差异太细和时间压力不明显。第二轮减少遮住太阳的藤叶，加粗星群和钟表刻痕，用连击时间条和最后八秒的天文台截图表现紧迫感。两轮均重拍并复查画布像素、玩法和构建。
