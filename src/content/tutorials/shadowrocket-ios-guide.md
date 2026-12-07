---
title: "Shadowrocket 小火箭 iOS 订阅导入与规则分流完整教程（2026版）"
description: "详解 iPhone / iPad 使用 Shadowrocket 导入机场订阅、开启自动更新、配置分流规则（配置模式）与常见节点超时排查。"
pubDate: 2026-11-16
updatedDate: 2026-12-05
category: "客户端教程"
tags: ["Shadowrocket", "iOS", "小火箭教程", "机场订阅"]
keywordTarget: "Shadowrocket小火箭使用教程"
platform: "iOS / iPadOS"
clientName: "Shadowrocket"
answerSummary: "在 iOS 上使用 Shadowrocket 仅需 4 步：1) 使用非国区 Apple ID 在 App Store 下载安装；2) 首页右上角点击「+」，类型选择「Subscribe」，粘贴机场订阅链接并保存；3) 底部进入「全局路由」选择「配置（Config）」实现国内外智能分流；4) 返回首页选中节点并开启顶部连接开关。"
readingTime: "7 分钟"
featured: true
faq:
  - question: "全局路由选「代理」还是「配置」？"
    answer: "日常使用强烈建议选择「配置（Config）」。「配置」模式会自动按分流规则让国内 App 直连、海外网站走节点；「代理」模式会把国内视频和微信流量也绕道节点，既变慢又浪费流量。"
---

## 第一步：安装与准备

Shadowrocket（俗称小火箭）是 iOS 平台生态最完善、协议覆盖最全的网络代理客户端之一，完整支持 Shadowsocks 2022、Trojan、VLESS-REALITY、Hysteria 2 与 TUIC。请在 App Store 核验正版开发者后下载安装。

## 第二步：导入机场订阅链接

1. 复制机场后台的「通用订阅」或「Shadowrocket 订阅链接」；
2. 打开 Shadowrocket，点击首页右上角 **「+」** 号；
3. 将 **「类型（Type）」** 改为 **「Subscribe」**；
4. 在 **「URL」** 一栏粘贴订阅链接，在「备注」栏填写对应机场名称（如 `边缘节点`），点击右上角 **「完成」**；
5. 返回首页，系统会自动拉取节点列表。

## 第三步：开启「配置」智能分流与定时更新

1. 在首页找到 **「全局路由（Global Routing）」**，将其设为 **「配置（Config）」**；
2. 点击底部 **「设置」→「订阅」**，打开 **「打开时更新」** 与 **「自动后台更新」**，确保机场更换入口或新增节点后手机端自动同步。

## 第四步：连通性测试与连接

点击首页 **「连通性测试」**，软件会显示各节点的响应耗时（ms）。挑选一个低延迟、1x 倍率的节点点击选中，最后打开最顶部的 VPN 开关并按提示完成 iOS 系统 VPN 授权即可。

> **省电与体验建议**：若不需要跨区访问海外应用时可随时关闭顶部开关；若在蜂窝移动网络下遇到个别节点断流，可优先尝试机场提供的 Hysteria 2 或 Trojan 节点。
