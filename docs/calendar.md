# 校历页（`/calendar/`）

官网只拥有展示与交互；[WHU-Calendar](https://github.com/ClosedWHU/WHU-Calendar)
继续拥有唯一校历数据、ICS 生成、年份清单和范围下载 API。不复制数据、不安装校历包。

## 展示与数据契约

- 薄路由：`src/pages/calendar.astro`；正文：`src/components/pages/CalendarPage.astro`；
  交互：`src/scripts/calendar.ts`，使用 `onPageSetup` 清理事件与请求。
- 页面只有简体中文，与 `/docs/` 一样不生成语言前缀版本。语言切换器保留当前页，
  记录的偏好仍用于其他已翻译页面。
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
  Google 订阅设置与原公开日历预览只提供外部链接，不自动加载 iframe 或探测 Google。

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
4. 手机窄屏与深浅色下检查选择器、长地址、教程；未展开 Google 教程时不应请求 Google。
5. 旧首页携带 `?theme=dark#guide` 应到官网相同 query/hash；检查旧域的
   `/all.ics`、`/2024-2025.ics`、`/years.json`、`/api/2024-2026.ics`
   仍返回原内容而非网页跳转。
