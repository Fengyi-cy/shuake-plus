# 刷课 Plus (`shuake-plus`)

超星学习通、智慧树等网课**视频自动连播 + AI 章节测验自动答题提交**油猴脚本，由 **Fengyi-cy** 持续维护。

> 基于开源项目 [jellyfish-p/shuakejiang](https://github.com/jellyfish-p/shuakejiang)（MIT 协议）二次开发与维护，感谢原作者 [jellyfish-p](https://github.com/jellyfish-p) 的前期基础工作。

---

## ✨ 刷课 Plus 核心修复与增强

针对实际刷课中最容易卡死的痛点做了重点修复：

1. **修复新版学习通选项选中误判，彻底打通自动提交**
   - 适配新版学习通（`mooc2` 蓝圈样式 `.num_option.check_answer` 等），解决「题目明明已选上，脚本却误判失败而不点提交」的问题。
2. **增强「提交」按钮与「确认提交」弹窗识别**
   - 兼容多种学习通版本的提交按钮（`.btnSubmit`、`a.Btn_blue_1`、`onclick` 含 `submit` 及文字兜底）与确认弹窗（`#workpop`、`#submitTest`、`.popDiv`、`.maskDiv` 等）。
   - 修复查找弹窗时被隐藏节点遮蔽的问题，自动关闭「暂时保存」弹出的「保存成功」提示框，并在 iframe 重载后自动重新定位最新页面文档。
3. **修复「任务点未完成」弹窗误点「返回」**
   - 严格排除「返回 / 取消 / 知道了」类按钮，仅在存在明确「下一节 / 确定」按钮时才确认跳转。
4. **防卡死循环保护 + 手动提交后自动续跑**
   - 若某章测验未提交成功或连续 2 次点击「下一节」仍停留在当前章，自动暂停跳转并给出提示，不再弹回视频页无限死循环；手动提交测验后脚本会自动识别完成状态并继续下一章。

---

## 🚀 快速安装（3 步上手）

### 1. 安装脚本管理器
浏览器安装 **Tampermonkey（篡改猴）** 或 **ScriptCat（脚本猫）**（Edge / Chrome 均适用）。

### 2. 一键安装脚本
点击下方任意直链即可拉起安装页并支持后续自动更新：

- **国内 CDN 加速直链（推荐）**：[点击一键安装](https://cdn.jsdelivr.net/gh/Fengyi-cy/shuake-plus@main/shuakejiang.user.js)
- **GitHub Raw 官方直链**：[点击一键安装](https://raw.githubusercontent.com/Fengyi-cy/shuake-plus/main/shuakejiang.user.js)

### 3. 配置 AI 接口
1. 打开任意学习通 / 智慧树课程页面，点击右上角 **`[🤖 刷课酱]`** 悬浮窗右侧的 **`⚙️`**。
2. 切到 **【🧠 AI 接口配置】**，填入任意 OpenAI 兼容接口（以 DeepSeek 为例）：
   - **API 接口地址**：`https://api.deepseek.com/v1`（也支持 OpenAI、硅基流动、Kimi、智谱、OneAPI 或本地 Ollama）
   - **API Key**：填入你自己的密钥（仅保存在浏览器本地，绝不上传）
   - **模型名称**：`deepseek-chat`
3. 点击 **【⚡ 测试 API 连接】** 确认成功后，点 **【💾 保存 API 配置】** 即可开始自动刷课与答题。

---

## 📋 主要功能

- **多平台支持**：超星学习通、智慧树、智慧职教 ICVE、中国大学 MOOC、学堂在线。
- **视频助手**：防检测倍速、自动静音播放、防暂停弹窗、视频随堂弹题处理、自动跳过已完成任务点。
- **AI 答题助手**：支持单选、多选、判断、填空、简答；支持并发批量请求、超星字体混淆还原（本地指纹表 / 图片视觉双模式）、做完自动提交与结果校验。

---

## 🛠️ 本地构建与测试

```bash
npm run build   # 打包生成 shuakejiang.user.js
npm test        # 运行语法、竞态、生命周期、答题与版本全量回归测试
```

## ⚠️ 免责声明

本项目仅供个人学习与前端自动化技术研究使用，请遵守所在平台的使用规范。
