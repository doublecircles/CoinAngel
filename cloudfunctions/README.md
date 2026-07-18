# 云函数目录（预留）

第一版为纯前端实现，未开通云开发，此目录仅作占位。

未来升级计划：

- `angel-advice/` — 调用大模型，根据用户输入的纠结事项生成个性化天使建议。
  开通云开发后，将 `miniprogram/utils/angel.js` 中 `getAdvice` 的实现
  替换为 `wx.cloud.callFunction({ name: 'angel-advice', data: { question } })`，
  并在 `miniprogram/app.js` 的 `onLaunch` 中初始化 `wx.cloud.init`。
