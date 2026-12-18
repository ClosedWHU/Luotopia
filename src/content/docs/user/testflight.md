---
title: 通过 TestFlight 安装 iOS 测试版
slug: docs/user/testflight
description: 使用 Apple TestFlight 安装和更新珞家 iOS 测试版
sidebar:
  order: 3
  label: TestFlight 安装
---

珞家 iPhone 和 iPad 测试版通过 Apple TestFlight 分发。第一次安装需要先安装 TestFlight，再接受珞家的测试邀请。

## 开始前准备

- 使用 iPhone、iPad 或 Apple 芯片 Mac。
- 系统版本满足下载页显示的要求。
- 设备已登录 Apple 账户，并且可以打开 App Store。
- 从珞家官网的 [下载页面](/download/) 打开 TestFlight 邀请链接。

## 安装步骤

<div class="lt-testflight-steps" aria-label="安装步骤">
  <article class="lt-testflight-step">
    <h3>1. 打开下载页面</h3>
    <p>在珞家官网点击 Apple 平台，然后点击“加入 TestFlight 以下载”。如果还没有安装 TestFlight，浏览器会先带你前往 App Store。</p>
    <figure><img src="/img/testflight/01-home.webp" alt="在珞家下载页点击 Apple 下载入口" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>2. 进入 TestFlight 下载入口</h3>
    <p>在下载页中选择 TestFlight 安装入口。</p>
    <figure><img src="/img/testflight/02-download.webp" alt="在下载页选择 TestFlight 安装入口" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>3. 在 App Store 获取 TestFlight</h3>
    <p>在 App Store 打开 TestFlight 页面，点击“获取”。TestFlight 是 Apple 官方应用。</p>
    <figure><img src="/img/testflight/03-store.webp" alt="在 App Store 获取 TestFlight" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>4. 打开 TestFlight</h3>
    <p>安装完成后点击“打开”。</p>
    <figure><img src="/img/testflight/04-get.webp" alt="打开 TestFlight" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>5. 允许浏览器打开 TestFlight</h3>
    <p>如果系统询问是否打开 TestFlight，请选择允许。</p>
    <figure><img src="/img/testflight/05-open.webp" alt="允许浏览器打开 TestFlight" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>6. 继续接受测试邀请</h3>
    <p>TestFlight 会显示测试说明和权限提示，按页面提示继续。</p>
    <div class="lt-testflight-step-images">
      <figure><img src="/img/testflight/06-network.webp" alt="继续 TestFlight 流程" loading="lazy" decoding="async" /></figure>
      <figure><img src="/img/testflight/07-continue.webp" alt="继续接受测试邀请" loading="lazy" decoding="async" /></figure>
    </div>
  </article>

  <article class="lt-testflight-step">
    <h3>7. 接受珞家测试邀请</h3>
    <p>在珞家测试页面点击“接受”。</p>
    <figure><img src="/img/testflight/08-invite.webp" alt="接受珞家测试邀请" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>8. 安装珞家</h3>
    <p>点击“安装”，等待应用下载完成。</p>
    <figure><img src="/img/testflight/09-install.webp" alt="安装珞家" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>9. 打开珞家</h3>
    <p>安装完成后点击“打开”。</p>
    <figure><img src="/img/testflight/10-launch.webp" alt="打开珞家" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>10. 处理 VPN 权限</h3>
    <p>首次使用校园网络相关功能时，系统可能会请求 VPN 权限。确认应用名称为珞家后，根据需要选择允许或暂不允许。之后也可以在系统设置或应用内重新处理权限。</p>
    <figure><img src="/img/testflight/11-vpn.webp" alt="处理 VPN 权限" loading="lazy" decoding="async" /></figure>
  </article>

  <article class="lt-testflight-step">
    <h3>11. 完成首次引导</h3>
    <p>选择语言并完成首次启动引导。通知、定位等权限可以按实际需要授予，也可以稍后在系统设置中调整。</p>
    <figure><img src="/img/testflight/12-welcome.webp" alt="完成首次引导" loading="lazy" decoding="async" /></figure>
  </article>
</div>

## 后续更新

- TestFlight 会显示可用的新测试版本。
- 建议打开自动更新，这样可以及时获得新的测试构建。
- TestFlight 测试构建通常有 90 天有效期。版本过期后，需要等待新的测试构建。
- 如果应用提示版本过期，请打开 TestFlight 检查是否有新的版本。

## 常见问题

### 点开链接后没有跳转

确认设备已安装 TestFlight。也可以复制邀请链接，在 Safari 中打开后再点一次“打开 TestFlight”。

### TestFlight 中找不到珞家

请先确认已经接受邀请，并检查 TestFlight 的“App”列表。如果邀请已满或已经失效，需要等待新的邀请链接。

### 我误点了“不允许”

VPN、通知等权限可以稍后在系统设置中重新开启。具体入口取决于系统版本，通常位于“设置 → 珞家”或对应的系统隐私设置中。

### 测试版过期了怎么办

TestFlight 构建有有效期。打开 TestFlight 查看是否有新版本。如果没有新版本，只能等待新的测试构建发布。

### Android 用户需要 TestFlight 吗

不需要。Android 请从[下载页面](/download/)选择 Android 安装方式。

### macOS 用户必须使用 TestFlight 吗

Apple 芯片 Mac 可以使用 TestFlight。下载页也提供 macOS DMG 直装方式，首次打开时可能需要按页面提示处理系统安全拦截。
