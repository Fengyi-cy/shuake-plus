// ==UserScript==
// @name         刷课 Plus - 网课视频 & AI 自动答题助手
// @namespace    https://github.com/Fengyi-cy/shuake-plus
// @version      2.2.7
// @description  基于 jellyfish-p/shuakejiang 二次修复：修复超星新版章节测验选项校验误判、提交按钮/确认弹窗匹配不全、未完成提示误点返回及死循环问题；支持自定义 OpenAI/DeepSeek/本地模型接口。
// @author       jellyfish-p, Fengyi-cy
// @license      MIT
// @homepageURL  https://github.com/Fengyi-cy/shuake-plus
// @supportURL   https://github.com/Fengyi-cy/shuake-plus/issues
// @updateURL    https://raw.githubusercontent.com/Fengyi-cy/shuake-plus/main/shuakejiang.user.js
// @downloadURL  https://raw.githubusercontent.com/Fengyi-cy/shuake-plus/main/shuakejiang.user.js
// @match        *://*.chaoxing.com/*
// @match        *://*.xuexitong.com/*
// @match        *://*.zhihuishu.com/*
// @match        *://*.icve.com.cn/*
// @match        *://*.icourse163.org/*
// @match        *://*.xuetangx.com/*
// @run-at       document-start
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      *
// ==/UserScript==
