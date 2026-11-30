# 校历页（`/calendar/`）

官网只拥有展示与交互；[WHU-Calendar](https://github.com/ClosedWHU/WHU-Calendar)
继续拥有唯一校历数据、ICS 生成、年份清单和范围下载 API。不复制数据、不安装校历包。

## 展示与数据契约

- 薄路由：`src/pages/calendar.astro`、`src/pages/[lang]/calendar.astro`；正文：`src/components/pages/CalendarPage.astro`；
  交互：`src/scripts/calendar.ts`，使用 `onPageSetup` 清理事件与请求。
- 页面覆盖官网十种语言；语言切换保留校历路径。
- 浏览器读取 `https://calendar.whu.sb/years.json` 的 `years: string[]`，格式为
  `YYYY-YYYY`，后一年度等于前一年度加一。清单可能不连续，不补造缺失学年。
  数据源必须允许跨域 GET（`Access-Control-Allow-Origin: *` 或官网源）。
  加载失败时提供重试，全部下载与订阅入口仍可使用；没有硬编码年份兜底。
- 全部下载为 `https://calendar.whu.sb/all.ics`，单学年为 `/<学年>.ics`，
  订阅为 `webcal://calendar.whu.sb/all.ics`。
- 范围下载使用原 API `/api/<起始年度>-<结束年度>.ics`。例如用户选择
  2024-2025 至 2025-2026 学年，链接为 `/api/2024-2026.ics`。
  API 收录条件是 `y1 >= start && y2 <= end`，包含两个边界学年，不按自然日期截断事件。
  页面只提供清单中存在的学年，结束学年不能早于起始学年。
- 下载是跨域普通导航，不依赖浏览器跨域 `download` 属性；范围 API 返回附件头。
- 下载区复用 `PlatformTabs`，以「按学年 / 自选范围」切换；单学年默认选择清单中最新学年。
- 导入教程复用 `PlatformTabs` 与设备识别，支持手动和键盘切换。
  旧站教程图保存在 `public/img/calendar/`，支持逐张查看。
  点击图片复用主页 `ImageLightbox.astro` 与 `src/scripts/image-lightbox.ts`，统一缩放、拖拽、
  触控手势、滚动锁定、焦点恢复与离页清理；浏览器不支持 dialog 时使用图片原链接。
- 校历与下载页共用 `src/scripts/google-access.ts`，并发请求同源 Cloudflare trace 与
  Google 图标。地区只作暂定判断；Google 成功立即确认，未成功则在 3.5 秒后回退。
  trace 失败不阻塞 Google 检测。可达时创建懒加载预览 iframe，不可达时移除；
  检测只是连通性提示，ICS 入口与外链始终保留。

此页不在构建期访问校历服务；更新校历源即可让用户下次打开页面看到新的年份清单，
无需重新构建官网。

## 旧站迁移

旧 `calendar.whu.sb` 仍承载全部数据。calendar 仓库仅将 `index.html` 替换为
首页跳转壳，`assets/main.js` 仅处理 `/` 和 `/index.html`，直接跳到
规范主域 `https://www.whu.sb/calendar/`，保留 query 和 hash。
新页保留 `#download`、`#guide` 教程入口。无 JavaScript 时由 meta refresh 跳转，
也可使用正文链接；此时静态 meta refresh 无法保留 query/hash。

不要在 DNS、域名重定向或平台中配置全域/通配跳转，否则会破坏 ICS 订阅与 API。
calendar 的 `.github/workflows/ci.yml` 仍先生成数据，再将根 `index.html` 和
`assets/` 复制到 `dist/`，然后发布 GitHub Pages；数据生成与发布流程不变。

## 验收

1. 从官网其他页面进入、离开、再次进入 `/calendar/`，确认年份与交互正常；切换语言不进入不存在的译文页。
2. 下载全部、单学年与范围 ICS；选择较晚的起始学年，确认结束选项不会产生倒序范围。
3. 拒绝剪贴板权限时，地址保持可选择并提示手动复制；阻断年份请求时可重试且静态下载仍有效。
4. 手机窄屏与深浅色下检查选择器、长地址、教程；检查设备推荐、键盘切换与教程图片翻页。
   页面 setup 即启动 Google 检测，预览 iframe 懒加载；离页应取消未完成检测并移除 iframe。
   首页和校历页分别验证灯箱打开、缩放、关闭、Escape 与焦点恢复，打开时离页须恢复页面滚动。
5. 旧首页携带 `?theme=dark#guide` 应到官网相同 query/hash；检查旧域的
   `/all.ics`、`/2024-2025.ics`、`/years.json`、`/api/2024-2026.ics`
   仍返回原内容而非网页跳转。
