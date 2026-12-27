# 广州地铁报站模拟器 | Guangzhou Metro Announcement Simulator

[![GitHub stars](https://img.shields.io/github/stars/zzhtool/gz-metro-simulator.svg)](https://github.com/zzhtool/gz-metro-simulator/stargazers)
[![License](https://img.shields.io/github/license/zzhtool/gz-metro-simulator.svg)](LICENSE)

一款基于纯前端（HTML5 / CSS3 / JavaScript）开发的**广州地铁报站模拟器**，免下载、打开浏览器即可体验。支持粤、普、英三语报站模拟、动态路线图交互、LED 走字屏显示，以及站台广播、站厅广播与应急广播场景。

> **在线体验**
> - 主站：[https://gzmetro.ccwu.cc](https://gzmetro.ccwu.cc)
> - 备用链接：[https://gzmetro.bbroot.com](https://gzmetro.bbroot.com)

---

## 界面预览

### 首页与线路总览
![首页与线路总览](home-screenshot.png)

### 线路报站与动态路线图（3 号线主线）
![线路报站与动态路线图](line-screenshot.png)

### 站台 / 站厅与应急广播面板
![站台与应急广播面板](emergency-screenshot.png)

---

## v2.8 更新亮点

- **自动播放下一站**：可在“选项”中开启，每站播报结束后间隔 **3 秒** 自动播报下一站，支持随时停止。
- **多场景与多线路持续扩充**：涵盖主力线路及站台、站厅与应急广播场景，适合同好浏览线路、听报站与体验交互。

## 核心特性

- **纯前端免下载**：采用原生 HTML5、CSS3 与 JavaScript 开发，无重型框架依赖，适配电脑与手机屏幕。
- **三语广播模拟**：支持粤语、普通话、英语报站与关门提示音等音频播控。
- **LED 走字屏显示**：模拟车门上方 LED 点阵滚动字幕与换乘、到站提示。
- **动态路线图**：支持运行方向、交路切换与站点定位、换乘信息查看。
- **多元广播场景**：除车内报站外，还收录了部分站台、站厅及应急广播内容。

## 技术栈

- **前端结构与样式**：HTML5、CSS3（Grid / Flexbox / 动画）
- **交互逻辑**：原生 JavaScript（ES6+）
- **音频与显示**：Web Audio / HTML5 Audio API、点阵/定制字体效果

## 参与贡献与反馈

欢迎地铁爱好者与前端开发者一起完善这个项目，你可以通过以下方式参与：

- **补充音频素材**：录制或补全缺失的线路、站点与场景广播音频。
- **核对线路与站点数据**：修正站点名称、换乘信息、区间与主题色。
- **优化界面与体验**：改进动态路线图、LED 效果或移动端交互细节。

如有建议、问题反馈或素材投稿，欢迎前往意见反馈通道 [**feedback.gzmetro.bbroot.com**](https://feedback.gzmetro.bbroot.com)，或发送邮件至 **zzh19526308283@outlook.com**。

## 关于作者

- **作者**：ZZH（独立开发者 · 高中生）
- **简介**：利用课余时间从零编写并持续维护「广州地铁报站模拟器」，希望让同好无需下载复杂客户端，打开浏览器就能体验三语报站与多场景广播。
- **零成本支持**：本项目不接受金钱捐赠。去 GitHub 点颗 Star、在 Bilibili 给个三连，或反馈站点勘误与音频素材，就是最大的支持。
- **相关链接**：
  - [GitHub](https://github.com/ZZHTool/gz-metro-simulator)
  - [Gitee](https://gitee.com/zzh0327zzh/gz-metro-simulator)
  - [Bilibili](https://space.bilibili.com/3546655446010320)
  - 联系邮箱：zzh19526308283@outlook.com

## 免责声明

本项目为个人非商业开源项目，仅供学习、研究及交流使用。

项目所用广播音频由开发者[ZZH](https://space.bilibili.com/3546655446010320)录制或来源于网络同好（如 [@红茶w](https://space.bilibili.com/9033373)），与广州地铁集团有限公司无任何关联。广州地铁的名称、标识及相关商标权归其原权利人所有；如权利人认为相关内容存在侵权，请通过邮件联系作者处理。
