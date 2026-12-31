# 官网开发

[English](./development.en.md)

本仓库是 [www.whu.sb](https://www.whu.sb) 的源码：一个 Astro 静态站点，部署在
Cloudflare Pages 上，`functions/` 目录提供少量 Pages Functions。

部署、环境变量与域名相关内容在 [deployment.md](./deployment.md)。

## 环境

Node >= 22.12（见 `package.json` 的 `engines`）。包管理器用 npm，仓库里提交的是
`package-lock.json`。

```sh
npm ci
npm run dev        # http://localhost:4321
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建产物
```

提交的 `package-lock.json` 中，npm 包的 `resolved` URL 统一使用
`https://registry.npmjs.org/`，保留 npm 生成的版本和 integrity。安装镜像只配置在
个人 `~/.npmrc` 或机器环境变量中，不提交项目级镜像配置。新增或升级依赖时显式使用
`npm install --registry=https://registry.npmjs.org/`（可附加包名），避免本机镜像写入 lock。

### 后台模式的 dev server

`astro dev` 支持后台运行，适合让服务器一直挂着：

```sh
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

## 技术栈

| 部分 | 选型 |
|------|------|
| 框架 | Astro 7，纯静态输出（没有 SSR，没有前端框架 island） |
| 样式 | Tailwind v4（`@tailwindcss/vite`）+ 手写设计 token |
| 字体 | Plus Jakarta Sans（拉丁）+ MiSans（中文），均自托管 |
| 背景 | `@paper-design/shaders` + three.js 的极光着色器 |
| 滚动 | Lenis（平滑滚动，实例挂在 `window.ltLenis`） |
| 图标 | `@material-symbols/svg-400`，构建时内联成 SVG |
| 路由 | Astro Client Router（`<ClientRouter fallback="swap" />`） |

页面上的交互一律是原生 TypeScript，通过 `onPageSetup()` 挂载 —— 没有 React/Vue。
新增交互前请先读 [页面约定](#页面约定)。

App 与 CLI 下载页共用 `src/components/PlatformTabs.astro`：传入系统列表、每项对应的
设备类型与本地化文案；面板的 `id` 为 `<组件 id>-panel-<系统 id>`，
`aria-labelledby` 为 `<组件 id>-tab-<系统 id>`。初始选择优先使用 URL hash，
其次使用 `src/scripts/device-platform.ts` 识别的系统。主下载链接共用营销样式 `.lt-download-action`。

`@closedwhu/luotopia-webkit/marketing` 提供标签键盘导航、抽屉分组和高度动画、灯箱缩放及焦点恢复。
官网通过 `onPageSetup` 传入当前页面的 `AbortSignal`，提供图片链接、文案和 Lenis 实例。
切换减少动态效果偏好时，等待菜单和灯箱释放滚动锁后再切换滚动方式。

架构选择器由 `src/scripts/architecture-picker.ts` 统一渲染与绑定，替换下载列表后会
恢复键盘焦点。两页的转义、文件大小、日期、版本徽章和模板替换共用
`src/scripts/download-ui.ts`，更新日志排版共用 `src/scripts/release-notes.ts`。
发布说明中的围栏代码先转义 HTML 并保留换行和缩进。Shell、PowerShell、Python 和 JSON
按需加载 Shiki，和静态命令共用 `command-themes.ts`。不支持的语言或高亮资源加载失败时
保持原文。用 `npm run releases:check`
检查代码块及相邻段落。下载页负责翻译、分页和长文展开，CLI 页按版本折叠。
两页和开放数据页的静态命令示例通过 `CommandSnippet.astro` 在构建时高亮。

HarmonyOS 下载面板复用 App Release 的徽章、附件列表及下载代理。共享资产映射按
`.hap` 扩展名（不区分大小写）识别 `platform: "harmony"` / `format: "hap"`，架构仅从
文件名中读取，不从平台推断。命名包含独立 `unsigned` 段时，下载标题显示本地化的
未签名说明；这不是对包内签名的验证。当前 Release 没有 HAP 时显示无包状态，
不沿用其他版本或拼接不存在的附件地址。侧载教程及第三方工具/视频链接在同一面板中。
`npm run releases:check` 通过真实 Release API 与下载代理入口验证分类和文件流，
并由 prebuild 执行。

`app-release.yml` 的正常发布和手动运行默认开启 `build_ohos`，通过自托管 Linux
runner 构建 HAP；手动运行可取消，Apple-only / Apple 状态查询等专用流程仍跳过。
公开 Release 只上传 `-harmonyos-arm64-unsigned.hap`，CI 不读取鸿蒙签名 Secrets。
用户按侧载指南为自己的设备签名；本机开发签名流程仍由 App 的 `tool/ohos/SIGNING.md` 说明。
SDK 使用 `ErBWs/ohos-sdk` 的固定版本镜像，下载分片保存在 runner 共享 toolcache，
通过 HTTP/1.1 断点续传并在解压前校验完整归档的 SHA-256。连接超时 15 秒，单文件
最多 5 分钟；下载速度低于 256 KiB/s 持续 30 秒时失败，保留分片供下次运行续传。
SDK 安装和 Flutter 初始化各限 15 分钟，HAP 构建限 45 分钟，鸿蒙任务总限 90 分钟。
Release 同时上传 `HARMONYOS-SIDELOAD.txt`，其安装指引先区分 unsigned 和设备授权的
signed 包，再说明签名、安装及续期。该说明上传失败会使发布步骤失败。

### Google Play 发布

`app-release.yml` 选择 Android `aab` 或 `both` 时，将正式 AAB 保存到 App 私有仓库的
`symbols-X.Y.Z-1234` Release（`luotopia-X.Y.Z-1234-android.aab`），与其他构建符号
同处保存，不上传公开仓库 Release 或 Actions artifact。配置仓库
secret `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` 后自动提交 Play；未配置时只保存构建文件。
服务账号需要对应应用的 Play 发布权限，并启用 Android Publisher API。
默认预发布走 `beta`，正式版走 `production`；仓库变量 `GOOGLE_PLAY_TRACK` 可指定轨道。
提交状态为 `completed`，正式轨道会提交完整发布并进入 Google 的审核/发布流程。

发布名称为 `vX.Y.Z+1234`。更新说明复用 `release-notes-i18n.json` 的英文翻译和当前
Release 中文原文，各取第一个正文段落，去除 Markdown。中文预算 450、英文 490 个
UTF-16 单元；超预算按比例保留开头并以 `…` 结尾，不切断字素簇，低于 Play 每语言
500 字符的上限。发布名称与更新说明仅在 runner 内生成临时 API 请求文件，
不作为 Release 附件上传。翻译缺失或对应旧正文时，
Play 提交失败，修复翻译后可以重发。

重发同一 tag：开启 `build_android`、选择 `android_packages=aab`，关闭其他不需要的
平台并保持 `rebuild=false`；会从私有 symbols Release 下载已有 AAB 并跳过构建。
不需要填写原 workflow run ID。`rebuild=true` 强制重建所选包并覆盖对应 Release 文件；APK、AAB 独立
判断复用。Play 已接收的 versionCode 只能复用摘要一致的文件；不同文件必须增加
`+1234` 构建号，不能用 GitHub 附件覆盖来绕过 Play 的唯一版本规则。

公开 Release 只保存 APK 和更新说明等公开分发文件。AAB 可携带原生符号元数据，
与独立 Dart 反混淆符号一样只存私有 App Release；公开仓库 Actions artifact 同样
不是私密存储。服务账号 JSON 和签名私钥不得加入任何公开附件。

相关检查：`actionlint .github/workflows/app-release.yml`、
`node --test tools/prepare-play-release.test.mjs`。

`functions/lib/github-releases.ts` 的 `mapReleaseAsset()` 为 App 与 CLI 提供同一套
资产字段；CLI 的二进制文件为 `format: "binary"`，校验文件为
`format: "checksum"`、`meta: true`。CLI 页面正文在 `CliPage.astro`，各语言路由只负责挂载。
两页的命令块使用 Shiki 的 github-light / github-dark 双主题及 `.lt-download-code`。
CLI 按实际下载文件名更新高亮模板，复制按钮始终复制当前架构的完整命令，并提供本地化反馈。
macOS v0.1.0-alpha.2 的 arm64 文件为 ad-hoc 签名，amd64 无签名；页面提供 Gatekeeper
首次运行指引。此结论来自发布文件的 Mach-O 签名信息及 SHA-256 校验，未在本机执行 macOS 文件。

## 目录结构

```
src/
  components/     # 复用的 Astro 组件（Navbar / Footer / PageHeader / …）
    pages/        # 整页正文（HomePage / FeaturesPage），被各语种的路由共用
  config/         # 内容即数据：features / downloads / friendLinks / legal / deeplinkRoutes
  i18n/           # 多语言：语种表 / 发布集 / 词典 / 查表 / 路由表，见下
  layouts/        # BaseLayout.astro —— 全站外壳
  pages/          # 路由。legal/ 下有 [slug].astro 动态路由，[lang]/ 下是每个语种的副本
  scripts/        # 客户端运行时：page-lifecycle、icon-svg、icon-source.server
  styles/         # global.css 引入 Tailwind、WebKit 营销体系和站点规则
                  # docs.css —— /docs 的 prose 与外壳样式（全部引用 lt token）
  content/docs/   # 文档内容（content collection，按小写语言代码分目录的 Markdown），见 docs/docs-site.md
functions/        # Cloudflare Pages Functions
  api/            # /api/releases、/api/appstore、/api/status
  lib/            # 运行时无关的核心逻辑（可被 Node 直接 import）
  _middleware.ts  # 域名白名单、深链域名重写、docs.whu.sb 301、404 的表示形式
public/           # 静态资源、.well-known、hot-update、scales
tools/            # 构建脚本（热更新清单生成、量表清单生成、AASA 校验、
                  # vite/font-plugins 字体插件）
```

内容改动优先落在 `src/config/` 而不是页面里 —— 功能列表、下载平台、友链、法律
文档都是数据驱动的。

## 贡献者数据

`ContributorsSection.astro` 与 App 共用 `/api/contributors`。该接口读取贡献者仓库最新
Release 的报告，并通过 `caches.default` 缓存整理后的公共响应 5 分钟；缓存 key 按
部署域名、报告仓库及测试代码范围区分，忽略无关查询参数。没有 Cache API 的运行时继续正常回源。
错误响应不写入报告缓存。`npm run contributors:check` 验证缓存命中、上游失败和
无缓存运行时的接口行为，并由 prebuild 执行。

metric v3 的卡片主指标为累计新增（绿色 `+`）、修改（橙色 `~`）、删除（红色 `-`），
当前保留代码降为次要指标，排序仍按保留代码。累计值仅统计非合并提交，按每个连续
替换块配对，合并专有的冲突解决不计入累计值；它们仍由原有代码溯源记录。
接口保留原有保留/取消字段的含义，并添加 `metricVersion` 和三个 `cumulative*Lines`
字段。滚动升级期间读取 v2 报告时累计字段为 null，前端显示“—”，不伪造为零。
完整响应缓存 key 含投影版本，避免沿用旧形状缓存。“新增后被移除”是另外的
来源归属信息，不能与删除归属相加当作额外删除总量。

贡献者页与 App 均默认开启“排除测试代码”。接口参数 `excludeTests=false` 选择
`contributor-sloc.json`，默认或 `true` 选择 `contributor-sloc-no-tests.json`。
报告缺失时返回错误，不用包含测试的数字冒充过滤结果。路径分类与历史重放由
Contributors 仓库负责；客户端只切换报告。快速切换会取消旧请求，避免旧结果覆盖新选择。

## astro.config.mjs 里的几件事

配置里除了 Tailwind 和 i18n 还有四个自定义 Vite 插件（两个字体插件抽在
`tools/vite/font-plugins.mjs`），每个都对应一个不写下来就会被人「顺手优化掉」
的坑：

**`misansWeights()`** —— MiSans 自带的 `@font-face` 声明的是小米切字体时用的字重
（Regular 330 / Medium 380 / Bold 630），不是本站请求的值。不重写的话
`font-weight: 400` 和 `500` 都会落到 Medium 380，MD3 字阶里 body 与 label 的区别
就没了。插件在 import 时把每个 face 的 descriptor 改写成标准字重，字形数据和
unicode-range 分片都不动。

**`pruneFontSubsets()`** —— 五个字族按字符簇切成 `unicode-range` 分片（MiSans 上游 56
个/字重），四千余条 `@font-face` 规则里站点用得到的只有几百条。插件扫 `src/**` 的
**源码文本**收集字符集，把覆盖不到任何一个字符的分片连同规则一起删掉，对应的 woff2
也就根本不会产出。字符集**按字族**取：模板与配置能渲染的字符，加上该字族在
`--font-sans` 里被点名的那些语种的词典（Plus Jakarta Sans 排第一、十种语种都用，取
全集）——共享样式表下，裁不掉的就是每个语种都要解析的死分片。顺带把 `src:` 里的
`.woff` 兜底删掉：woff2 的支持下限远低于本站内核下限，那 518 个文件谁也用不到。

必须在 `transform` 阶段做而不是 `generateBundle`：Vite 是在 transform **之后**算 CSS
哈希的，晚剪会让剪完的字节顶着剪前的文件名发出，而那个名字是 `immutable`、缓存一年。
只在构建时生效，dev 下始终提供完整字族（否则改一个字要重启服务器才看得到，很难查）。

**扫的是文本，注释也算。** 这条会咬到 i18n，见[多语言](#多语言i18n)。

**`flattenCssLayers()`** —— Tailwind v4 把所有产物塞进
`@layer properties/theme/base/utilities`，而级联层是 Chromium 99+ 的特性。更老的
Android WebView（无 Play 服务的停更设备）**整块丢弃**解析不了的 `@layer`，于是所有
工具类消失、页面塌成无样式 HTML。插件在 `generateBundle` 阶段把层展开，保留原本的
层优先级顺序。只在构建时生效 —— `astro dev` 仍然输出分层 CSS，所以验证老内核行为
必须用 `npm run build && npm run preview`。

**`statusDevApi()`** —— `astro dev` **不会**运行 `functions/`（Pages Functions 是
Cloudflare 运行时的东西），本地访问 `/api/status` 会 404。这个中间件在本地提供同一个
端点，调用的是**同一份** `functions/lib/uptimerobot.ts`，只把 `caches.default` 换成
内存 Map。凭据按 wrangler 的顺序读：`.dev.vars` → `.env.local` → `.env` →
真实环境变量；没有 key 时返回 503 `not_configured`，和生产一致。

下载相关 API 在 `astro dev` 下由 `tools/vite/dev-fixtures.mjs` 提供数据快照，
包括 App Releases、App Store、Microsoft Store 和 `/api/cli/releases`；
CLI 快照为 `tools/dev-fixtures/cli-releases.json`。不配置 Token 也能预览两页的下载列表、
架构切换与更新日志。设置 `LT_DEV_FIXTURES=0` 可关闭快照。
快照只提供展示数据；验证真实 API 和安装包下载仍需
`npm run build && npx wrangler pages dev dist` 及具有 CLI 私有仓库读取权限的 `GITHUB_TOKEN`。

**`minifyHtmlPages()`** —— `astro:build:done` 的最后一步，用 `html-minifier-terser`
清理产物 HTML：去掉注释、折叠空白、压缩 `is:inline` 脚本和内联 CSS。Astro 自带的
`compressHTML` 只折叠标签间空白，注释和 `is:inline` 脚本原样输出；打包的 JS / CSS 已由
Vite 压缩，这里不再碰。`<pre>` / `<textarea>` 的内容逐字节保留，布尔属性仍是 `disabled`
这种只写属性名的形式。内联脚本只去注释和空白（不 `compress`、不 `mangle`）：它们是在
模块加载前运行的主题 / reveal 兜底，并与模块共享全局变量（`__ltDeeplinkRoots`、
`window.__ltRevealsFallback`）；terser 不改写语法，Chrome 66 下限不受影响。内联 CSS 由
`compactCss()` 用 postcss 只去节点之间的空白，不用库自带的 clean-css——后者还会改写输入，
会调换已压缩样式的选择器顺序。解析不了的脚本或样式会告警并保持原样。**静态文本若依赖
自身换行**（`whitespace-pre-line` / `pre-wrap`）会被折叠掉——目前唯一的
`whitespace-pre-line` 元素（`FriendLinks`）由运行时填充，不依赖静态换行；新增这类静态
内容时要注意。

## 构建目标：Chrome 66

```js
target: ['chrome66', 'safari12', 'firefox68', 'edge88']
```

Vite 默认的 `baseline-widely-available`（约 Chrome 107）会原样输出 `?.` / `??`，而
这在 Chrome 80 以下是**解析错误** —— 模块一行都跑不起来。66 是这份代码实际能服务的
下限：`AbortController`（66，page-lifecycle 的核心）、动态 `import()`（63，着色器
chunk）、`import.meta`（64）都在，其余由 esbuild 降级。

再往下就退化成无 JS 路径：可读的静态 HTML（展平后的 CSS 不需要 JS）加上 `<head>`
里的 reveal 兜底 / `<noscript>`。

**写客户端代码时的硬性约束**：

- 不用 `replaceAll`（85+）、`Array.prototype.flat`/`flatMap`（69+）、
  `Object.hasOwn`（93+）、`AbortSignal.any`（116+）、`AbortSignal.timeout`（103+）、
  `structuredClone`（98+）
- 不用 `inset` 简写（87+）—— 写 `top/right/bottom/left`
- `@property`（85+）、`color-mix()`（111+）可以用，但必须有可接受的降级
- 监听器统一用 `{ signal }`，`page-lifecycle.ts` 会给老内核打补丁

## 设计系统

`src/styles/global.css` 从 `@closedwhu/luotopia-tokens/marketing-tailwind.css` 引入官网营销体系。官网和文档共用它的两层样式。Auth 和 Web 使用独立的产品主题。维护营销样式时，在 Luotopia-WebKit 更新 `packages/tokens/src/marketing*.css`，在 `packages/webkit/marketing` 维护 Astro 组件。本站保留路由、翻译、品牌资源、WebGL 挂载和 `onPageSetup` 生命周期。

1. `:root` / `:root.dark` 里的 `--lt-*` 原始值 —— 永远输出、不会被 tree-shake，
   也是深色模式唯一的切换点
2. `@theme` 里的别名 —— 教 Tailwind 生成工具类（`text-title-medium`、
   `bg-surface`、`rounded-card`、`backdrop-blur-glass`）

色板与字阶来自 MD3（种子色 `#005BAC`，与 App 的
`AppDesignLanguage` 同源），但**表面模型不是 MD3 的**：不透明 tonal surface 被换成
了一整套透明度阶梯（玻璃）。几何尺寸不是网页自己发明的 —— 圆角取自 App 的
`AppDesignLayout.glass()`（control 14 / nested 18 / card 28 / group 32），模糊取自
`kAppGlassBlurSigma`（10）与 `appGlassStyle(blur:)`（8）。

共享极光背景独立于玻璃表面渲染，玻璃的透明度和背景模糊始终保留。柔和色场的 WebGL
渲染上限为约 13 万像素，文字、玻璃边缘与网格仍按原生分辨率绘制；`ShaderMount` 的
`minPixelRatio` 是下限，不能用它限制高 DPI 设备的绘制开销。桌面静止时最高 20 Hz，
滚动时最高 4 Hz，最后一次滚动事件后 150 ms 恢复，动画相位按实际时间推进。触屏主指针、
省流量与减少动画偏好继续使用静态色场。固定背景上下各预留大视口高度的 10%，使用独立
合成层且不施加边缘 paint containment，避免浏览器工具栏收起时新露出的区域等待重绘。
指针光照仅响应鼠标移动
和窗口大小变化，每帧合并一次输入，只读取 `IntersectionObserver` 标记为可见的面板；
滚动事件不更新高光坐标；480px 柔和光斑按 4 CSS px、边光方向按 2 度量化，渐变参数
没有变化时不写入样式。`--lt-light-*` 不做 CSS 过渡，
避免把渐变插值变成每帧重绘整块玻璃。相同坐标的 `pointermove` 不触发高光更新，防止滚动时
浏览器为光标下的新元素合成指针事件。`.lt-lift` 保留位置过渡，但悬停阴影直接切换，不对
`box-shadow` 插值：卡片经过静止光标时也会触发 hover，阴影动画会重复重绘玻璃。
背景与光照由 `AuroraBackground.astro` 与 `BaseLayout.astro` 统一管理。
友链行 `.lt-flink` 同样只过渡位置，悬停填色和内阴影直接切换，避免长玻璃列表内逐行触发绘制动画。

### 玻璃的三条硬规则

改样式之前先阅读 `marketing.css` 和 `marketing-tailwind.css` 的注释，尤其注意以下约束。

**backdrop-filter 需要背后有东西。** 没有活动内容的背景，模糊会退化成一坨半透明
塑料。这就是 `BaseLayout` 在每一页都铺一层 page-fixed 极光的原因，不只是装饰首屏。

**opacity < 1 会让元素变成 backdrop root。** 此时它内部的 `backdrop-filter` 不再
采样页面，玻璃会瞬间变平。所以：
- 含玻璃的元素入场动画只能动 `transform`（`.lt-reveal-lift`）
- 需要淡入的纯文本元素才用 `.lt-reveal`
- 淡入淡出的浮层（tooltip / snackbar）用不透明的 inverse surface，不用玻璃

**嵌套玻璃没有意义。** 父面板已经模糊过极光了，子元素再模糊一次采样到的是父面板
自己的填充，视觉无变化、每个元素多一个合成层。面板内的行用 `.lt-inset` /
`.lt-inset-raised`（`FriendLinks` 与 `/status` 都是这个写法）。

**圆角容器要滚动，就得是两个元素。** `border-radius` 只圆容器自己的背景，不圆它的
滚动条：滚动条按 border box 的整个高度画成方的，滑块走到两端时就落在圆角轮廓**外面**，
而不是被圆角切掉。把滑块本身设成圆角也没用——轨道仍然是顶天立地的。

只有**裁剪祖先**能解决，因为在祖先内部滚动条只是普通子内容，会被祖先的圆角裁剪区切到。
所以形状固定为：外层放圆角 + `overflow: hidden`，内层放 `.lt-scroll-y` +
`overflow-y: auto`。`.lt-dialog-card`/`.lt-dialog-body`、`.lt-lang-panel`/
`.lt-lang-scroll`、`.lt-mobile-menu`/`.lt-mobile-menu-scroll` 都是这个结构，照抄即可。

`clip-path: inset(0 round Npx)` 直接加在滚动容器上、或者给 `::-webkit-scrollbar-track`
加 `margin`，都能省掉这层元素——但两者都建立在「某个引擎会裁剪自己的滚动条」这个猜测
上。包一层是级联规则**保证**的行为，而本站的标准是：停更的 Android WebView 也得能活。

`/status` 上曾经有 12 张各自带 `backdrop-filter` 的卡片，快速滚动时合成器来不及对
固定的 WebGL 画布重新采样，就直接画卡片自己的白色半透明底 —— 表现为滚动中的白块。
改成「每组一个玻璃面板 + 内部 inset 行」之后消失。

### 动画的另一条：fill-mode

入场动画用 `backwards`，不要用 `both`。终帧本来就是元素的自然状态，`forwards` 只会
让合成层在动画结束后**永久**留着，之后每一帧滚动都要重新光栅化。

## 页面约定

**外壳**：所有页面走 `BaseLayout`（`title` 必填，`description` 可选，`bare` 去掉
导航/页脚，`noindex` 加 robots 标签）。内页顶部用 `PageHeader`，它自带比首屏更弱的
hero wash —— 内页是文档，不是落地页。

**客户端脚本必须用 `onPageSetup()`**（`src/scripts/page-lifecycle.ts`）：

```ts
import { onPageSetup } from "../scripts/page-lifecycle";

onPageSetup((signal) => {
  // 所有 addEventListener 传 { signal }
  // 定时器 / observer 在返回的清理函数里销毁
  return () => clearInterval(timer);
});
```

原因是 Astro 会按 URL/内容去重打包后的脚本：第二次访问同一页时脚本**不会重新执行**，
而它上次绑定的 DOM 已经被换掉了。`astro:page-load` 是唯一可靠的每次导航入口，
`AbortSignal` 负责在下次 swap 之前自动解绑。直接在模块顶层绑事件会泄漏。

**滚动揭示**：`.lt-reveal` / `.lt-reveal-lift` 由 `BaseLayout` 里的
IntersectionObserver 在页面加载时统一认领。**运行时插入的 DOM 不会被观察到**，加了
这两个类就会永远停在 `opacity: 0`。异步渲染的内容请自己写入场动画（只动
`transform`），参考 `/status` 的 `lt-st-rise`。

**图标**：Astro 模板里用 `<Icon name="material_symbol_name" />`（构建时内联）；
客户端脚本里拼 HTML 时按 `download.astro` 的写法：

```ts
import { normalizeIconSvg } from "../scripts/icon-svg";
import raw from "@material-symbols/svg-400/outlined/open_in_new.svg?raw";
const icon = normalizeIconSvg(raw, "text-base");
```

**Tailwind 的类名扫描**：v4 扫的是源码文本，所以 JS 模板字符串里的工具类也能被
识别（`download.astro`、`status.astro` 都这么写）。反过来说，`tools/`、
`functions/`、`docs/` 里的类形状字符串会被 `@source not` 排除，否则注释里的示例会
被编译成没人用的工具类。

**转义**：凡是把 API 数据拼进 `innerHTML` 的地方都要过 `escapeHtml()`。监控名、
Release 说明这些都来自外部。

## 热更新清单

App 的解析器热更新脚本放在 `public/hot-update/scripts/`，数据资产（如 AI 模型
元数据目录，`.json.gz`）放在 `public/hot-update/assets/`，清单是
`public/hot-update/manifest.json`。App **只接受有有效 Ed25519 签名的清单** ——
校验和对了但签名无效同样会被拒。数据资产不进沙箱执行，完整性由清单签名加
每文件 sha256 保证；模型目录由 `.github/workflows/sync-model-metadata.yml`
每日重建（需要仓库 secret `HOT_UPDATE_ED25519_PRIVATE_KEY`，与 Cloudflare
Production 变量同值），详见 [public/hot-update/README.md](../public/hot-update/README.md)。

首次本地开发要初始化一次签名密钥：

```sh
npm run hot-update:init-key
```

私钥写进已被忽略的 `.env.hot-update`，公钥只安装到相邻的 App 工作区。然后：

```sh
npm run hot-update:generate
npm run hot-update:verify
```

`npm run build` 会通过 `prebuild` 自动生成清单，签名密钥不可用时**构建失败**。
生产环境必须以 secret 提供 `HOT_UPDATE_ED25519_PRIVATE_KEY`（base64 编码的 PKCS#8
私钥）。

`prebuild` 还会跑 `check:aasa`（`tools/verify-aasa.mjs`），校验
`apple-app-site-association` 的格式。

## 量表清单

App 的心理量表数据放在 `public/scales/data/`，清单是
`public/scales/manifest.json`。与热更新不同，**这份清单不签名，也不需要任何密钥**
—— 量表是数据而不是可执行代码，完整性由 HTTPS 加每文件 sha256 保证，客户端下载
后逐个校验摘要。所以它在本地、PR Preview 和生产构建里的生成结果完全一致，不存在
「Preview 拿不到密钥」的问题。

```sh
npm run scales:generate   # 扫描 data/ 重新生成 manifest.json
npm run scales:check      # 只校验已提交的清单是否最新，不写文件（CI 用）
```

生成器（`tools/generate-scale-manifest.mjs`）在以下情况直接失败：文件不是合法
JSON、文件内 `id` 与文件名不符、缺 `name` 或 `abbreviation`、单文件超过 4 MB、
或生成的清单为空。`updatedAt` 与两个 `version` 只在内容真的变了时才动，因此重复
运行是幂等的 —— 这正是 `scales:check` 能用来卡住「改了数据忘了重新生成清单」的
前提。

字段含义、客户端的缓存与校验流程，以及**量表数据的版权与许可**（MMPI-2 上游为
GPLv3，需要单独评估），见 [public/scales/README.md](../public/scales/README.md)。

## 多语言（i18n）

站点是**纯静态**的：没有 adapter，没有 SSR。所以 `Astro.preferredLocale` 恒为
`undefined`，Astro 自带的 i18n 中间件也只在构建期跑一次。分工因此是固定的：

| 层 | 文件 | 职责 |
|----|------|------|
| 配置 | `astro.config.mjs` 的 `i18n` | 声明语种、决定 URL 形状（`prefixDefaultLocale: false`，默认语种留在 `/`） |
| 语种表 | `src/i18n/locales.ts` | code → URL 段 / 本地名 / hreflang / og:locale，以及 `Accept-Language` 的折叠规则 |
| 发布集 | `src/i18n/published.json` | 真正构建的语种。配置文件、语种表、校验脚本三方共读这一份 |
| 词典 | `src/i18n/<code>.json` | 扁平点号 key；默认语种那份定义 key 集 |
| 查表 | `src/i18n/ui.ts` | `useTranslations()`、`routeUrl()`、`hreflangAlternates()` |
| 路由表 | `src/i18n/routes.ts` | `ROUTES` 与 `TRANSLATED_ROUTES`：哪个语种翻了哪个页面 |
| 路由 | `src/pages/[lang]/*.astro` | 每个已发布语种一份，正文共用 `src/components/pages/*.astro` |
| 法律文档 | `src/config/legal.ts` | 只存**结构**（slug、`lastUpdated`、每节有无正文、几个子节），正文按位置派生 key 落在词典里 |
| 首访识别 / 404 语言 | `functions/_middleware.ts` | `Accept-Language` → 302，以及按语种替换 404 文档，见[部署文档](./deployment.md#语言协商) |

页面组件里**不传 locale**，一律读 `Astro.currentLocale`（Astro 按路由填：`/en/features`
→ `en`，`/features` → 默认语种）。这样路由文件只是壳，两份实现不可能对不上。

十个语种当前都翻了全部 13 条路由（含 CLI 下载页）。`TRANSLATED_ROUTES` 因此对每个语种都是
`ALL_ROUTES`——但**保留这张表**，因为「某语种只翻一部分」是随时可能再出现的状态，而
链接生成、`hreflang`、中间件的重定向闸门三处都靠它。

### 加一个语种

1. 写 `src/i18n/<code>.json` —— key 集必须与默认语种**完全一致**，占位符也要一致，
   `npm run i18n:check` 会卡住缺漏与多余
2. 在 `src/i18n/locales.ts` 的 `LOCALES` 里加一行
3. 把 code 加进 `src/i18n/published.json`
4. 在 `src/i18n/routes.ts` 的 `TRANSLATED_ROUTES` 里登记翻了哪些页面

页面文件不用动：`src/pages/[lang]/*.astro` 由 `PREFIXED_LOCALES` 驱动，自动多出一份。

只翻一部分页面是可以的，登记没翻的那部分留给默认语种即可。

### 部分翻译时各处怎么表现

`TRANSLATED_ROUTES` 是唯一的事实来源。某个语种没登记的页面：

- 导航与页脚由 `routeUrl()` 生成链接，**直接指向默认语种的 URL**，不经过重定向
- 切换器由 `pathInLocale()` 决定目标，切到没有译文的页面时停在原页——但 cookie 会
  记住这次选择，之后有译文的页面就是那个语种
- `hreflang` 不声明该语种有这个页面。声明一个会 404 的 alternate 比不声明更糟：
  搜索引擎会校验整个 cluster，有一个成员不回应就整组作废
- 中间件**不会**把首访者重定向到该路径的语种版本。否则会先 404、再被 404 回退弹回
  原路径、然后又被识别一次——死循环

带语种前缀的路径 404 时，中间件先探一次去掉前缀的路径：命中就 302 过去，没命中就直接
回该语种的 404 文档。

Astro 自带的 `i18n.fallback` **不要用**：它认不出 `src/pages/[lang]/*` 建出来的路由，
会把 `/en` 当成一个待翻译的普通页面，在 `/en/en` 生成跳转壳，而且它给 `/en/features`
生成的壳优先级**高于**真正的英文页——真的译文会被直接丢掉，构建只报一条 warning。
它产出的壳还是 2 秒 meta refresh、canonical 指向裸域，等于两跳重定向。

### 404 页为什么是路由而不是产物

`dist/404.html` 只能有一份——**这个文件本身就是 Pages 的配置**（见部署文档）。所以九种
译文是普通路由 `src/pages/[lang]/404.astro`，构建出 `/<locale>/404/`，由中间件在 HTML
404 上取对应那份、仍以 404 状态返回。`ROUTES` 里因此有一条 `notFound: "/404"`，
`/404` 与 `/<locale>/404/` 都能直接访问，这与本站一直允许 `curl /404` 是一致的。

它是 `noindex` 的，所以 `BaseLayout` 不给它输出 `hreflang` 簇——`/open` 同理。给
noindex 页面声明 alternate 没有意义，而且簇不对称比不声明更糟。

### App 契约：这几样不能被多语言动到

`app/lib/core/config/app_config.dart` 直接从 `siteBaseUrl` 拼这些 URL，**没有语种前缀**，
所以它们必须永远以默认语种、原路径、原字节提供：

| URL | 用途 |
|-----|------|
| `/data/legal.json` | 法律文档目录（版本 + 各文档 `lastUpdated`），客户端据此判断缓存是否过期 |
| `/data/friend-links.json` | 友链目录，含 QQ 群原生唤起所需的 `groupUin` / `androidKey` / `iosAuthSig` |
| `/legal/<slug>.md` | 法律文档的 Markdown 源，客户端**原生渲染**而非 WebView |
| `/legal/<slug>/` | 同上的 WebView 兜底 |

`config/legal.ts` 与 `config/friendLinks.ts` 的重构都是**加法**：默认语种的输出字节不变，
译文走 `/<locale>/legal/<slug>.md` 这类新路径。`renderLegalMarkdown()` 只在非默认语种
多输出一行「以简体中文为准」的声明，这正是默认语种那份必须保持原样的原因——它是 App
会缓存并按 `lastUpdated` 校验的文档。

改这两个文件之后必须比对摘要：

```sh
npx astro build
certutil -hashfile dist\data\legal.json SHA256
certutil -hashfile dist\data\friend-links.json SHA256
certutil -hashfile dist\legal\terms.md SHA256
```

`tools/check-i18n.mjs` 会走 `legalDocuments` 的结构、按位置推出全部 key，并断言默认
语种词典一个不缺、也没有哪个 `legal.*` key 指向已不存在的章节。派生 key 是这套 i18n
里唯一一处类型系统管不到的地方：加一节而忘了十份词典，页面上就会直接渲染出
`legal.privacy.s12.heading`。

### 两个会咬人的地方

**字体裁剪把注释也算进去；十种语言的压力由"按字族裁剪"消化。** `pruneFontSubsets()`
扫的是 `src/**` 的源码文本，数据和注释一视同仁。但共享样式表意味着每个语种都要解析
全部 `@font-face`，所以裁剪的谓词不是"全站字符集"，而是**字族 × 能用它的语种**：
`--font-sans` 里 MiSans 只被 zh-Hans 点名、Noto Sans TC/JP/KR 各只被一个语种点名
（MiSans 是简体导向，没有 `locl`，简繁同码位的字会渲染成简体字形），于是每个字族的
字符集 = 模板与配置能渲染的字符（含 `i18n/locales.ts` 的本地名——切换器在每种语种的
每页都渲染它们）+ 该语种的词典和 `src/content/docs/<locale>/` 中的 Markdown。只出现在别的语种词典里的字，对这个字族就是不可达分片，直接裁掉。构建产物
实测：411 条 `@font-face` 规则、411 个 woff2 文件（MiSans 62 + Noto Sans TC 86 + JP 154
+ KR 106 + PJS 3）；共享样式表 450 KB raw、146 KB gzip、53 KB brotli，其中字体分片占
raw 的 86%、`unicode-range` 列表占 71%。

几条相关的约定：

- 分片是**惰性**的。`unicode-range` 决定浏览器只在页面真的渲染到某个字符时才去下对应
  的 woff2，所以西班牙语访客不会下载谚文分片。涨的是 CSS 体积，不是字体流量
- 样式表仍然**全站共享一份**。按语种拆表能再省约 30 KB brotli（拉丁语种降到 ~11 KB），
  但 Astro 按 import 图打包 CSS、不按渲染树，条件渲染的组件救不了它；唯一的拆法是让
  120 个路由壳各自 import，代价是每次切语种重下一份表。当前不做
- 运行时才出现的中文（/status 的监控名、缺译文时回退的手写 release notes）不在任何
  字符集里，落到系统字体——与裁剪前相同，`--font-sans` 保留 PingFang/雅黑就是为此
- i18n 相关模块的注释一律英文；要引用中文原文时改成转述，别照抄。一条引用了十种语言
  本地名的注释，实测要多留 6 个分片、6,893 字节

本地名（endonym）不能省：切换器必须在任何语种下都能让看不懂当前页面的人找到自己的
语言，所以它按各自文字渲染，不翻译成本地语的说法。

**`transition:persist` 与语种是冲突的，四处。** 持久化元素不参与 swap，所以：

- `Navbar.astro` 的 persist 名带语种（`lt-navbar-${locale}`）：同语种导航照旧走持久化，
  跨语种导航重新渲染一份，否则旧语言的标签会留在新语言的页面上。`<html lang>` 不用管，
  Astro 会从新文档同步根元素属性（`BaseLayout` 的 `preserveRootState` 只负责 theme 与
  kiosk 这两个纯客户端状态）。
- 而 persist 名一变，元素就被换掉，**导航栏脚本里所有模块级引用都指向了脱离文档的
  节点**——Astro 按内容去重脚本，模块不会重新执行。后果是切一次语言之后主题开关、
  汉堡按钮、语言面板全部静默失效。所以 `Navbar.astro` 的脚本必须走
  `onPageSetup()`（见[页面约定](#页面约定)），每次导航重新查询元素；
  `onBeforeNavigation()` 里同理，只能实时查询，不能捕获。
- 同语种那次「便宜的持久化」还有另一面：**服务端渲染进导航栏内部的东西，全部冻结在
  第一个把这条栏搬上屏的页面上**。导航链接与 logo 是按语种绝对定位的，冻结了也照样
  对；但切换器的 href 来自 `pathInLocale(Astro.url.pathname, …)`，描述的是它被构建
  出来的那个页面。于是从 `/en/features/` 走到 `/en/download/` 再点日本語，会落到
  `/ja/features/`；更糟的是**一次从 `/` 开始的访问，会把该语种之后所有切换都钉死在
  `/<lang>/`**——这正是「切语言总是回首页」的成因。`Navbar.astro` 因此在
  `astro:before-swap` 里把新文档的 href 拷到持久化的栏上。选择拷贝而不是在客户端重算，
  是为了把「目标语种没翻译这条路由时回退到默认语种」这个判断留在服务端，而不是把
  `TRANSLATED_ROUTES`（连同语种表里的本地名）复制进导航栏 chunk。
- 导航链接的 `aria-current` 同样是按页生成的，由同一个 handler 一起拷。它曾经在客户端
  由**第二份**匹配规则重算，而两份不一致：客户端用 `base === "/"` 表示「这是首页，精确
  匹配」，这只在默认语种下成立。其它语种里首页的 base 是 `/en`、`/ja`……是该语言下每个
  页面的前缀，于是整个访问期间首页一直是高亮的。现在服务端改成与
  `routeUrl(locale, "home")` 比较而不是与字面量 `/` 比较，客户端那一份直接删掉。同一条
  规则写两遍不是冗余，是定时炸弹。

**切换器链接直接指向目标 URL，不带 `?lang=`、不经过重定向**，形状与站内其它链接完全
一致。曾经带过 `?lang=`，指望中间件 302 换 cookie 再落到干净 URL，并靠
`data-astro-reload` 让它走整页导航——但**那个属性在 Astro 7 里根本不存在**（整个包里
搜不到），所以点击始终走 Client Router 的 fetch+swap，中间夹一个 302。改成直链后重定向
从点击路径里消失了，路由能保住是因为 href 本身就是那条路由；偏好 cookie 由捕获阶段的
委托监听在导航开始前写入。中间件仍然认 `?lang=`，那是给 App 深链和无 JS 调用方用的。

`data-astro-prefetch={false}` **是有效的**（Astro 的 `elMatchesStrategy` 对字符串
`"false"` 直接返回 false），必须留着：`prefetchAll: true` 否则会让鼠标划过就把十个语种
的整页文档全预取一遍。

### 校验

```sh
npm run i18n:check        # 源码层：词典、语种表、配置、路由表互相一致
npm run i18n:check:dist   # 构建后：TRANSLATED_ROUTES 与 dist/ 双向对齐
```

`i18n:check` 已挂进 `prebuild`。`--dist` 那半边需要产物，所以是单独一条命令，改了路由
登记之后要手动跑一次。
## 提交前

仓库没有测试套件，也没有 lint 脚本。最低要求是构建能过：

```sh
npm run build
```

`onBrokenLinks: 'throw'` 是文档站的设置，本站没有等价物 —— 改了路由记得手动点一遍
导航和页脚链接。涉及老 WebView 的改动（CSS 层、语法降级）必须用
`build && preview` 验证，dev server 看不到。

`functions/` 也一样，`astro dev` 不跑它。语言协商、404 的表示形式、深链域名改写都要
用 `npm run build && npx wrangler pages dev dist` 才看得到；本地 workerd 的兼容日期可能
落后于当天，报 `requires compatibility date` 时加 `--compatibility-date <它支持的那天>`。
