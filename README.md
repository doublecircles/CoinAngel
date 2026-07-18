# 硬币天使 CoinAngel

一个治愈系微信小程序：当你纠结一件事「做还是不做」的时候，向天使抛一枚硬币，获得答案和一句温暖的话。

## 功能（v1）

- 🪙 抛硬币决策：翻转动画后给出「去做吧！」或「先不做」
- 😇 天使文案：内置治愈系文案库，随机送你一句天使的话
- ✍️ 提问可选：可以写下纠结的事再抛，也可以直接抛
- 📴 纯前端实现：无后端依赖、不收集任何数据、零运行成本

## 快速开始

1. 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 克隆本仓库：

   ```bash
   git clone https://github.com/doublecircles/CoinAngel.git
   ```

3. 打开微信开发者工具 → 导入项目 → 选择本仓库根目录
   - 已有小程序 AppID 则填入；没有可选「测试号」体验
4. 编译预览即可

## 项目结构

```
CoinAngel/
├── miniprogram/              # 小程序源码
│   ├── app.js                # 入口（预留云开发初始化位置）
│   ├── app.json              # 全局配置
│   ├── app.wxss              # 全局样式（治愈系渐变背景）
│   ├── pages/index/          # 主页面：提问、抛硬币、结果卡片
│   └── utils/angel.js        # 天使决策模块：文案库 + getAdvice 接口
├── cloudfunctions/           # 云函数目录（v1 未启用，预留）
└── project.config.json       # 开发者工具项目配置
```

## 升级路线

- v1（当前）：固定文案库，纯本地
- v2 规划：开通云开发，`angel-advice` 云函数接入大模型，按用户输入的纠结事项生成个性化建议；`utils/angel.js` 的 `getAdvice` 已按异步接口设计，升级无需改动页面代码

## 许可证

待定。
