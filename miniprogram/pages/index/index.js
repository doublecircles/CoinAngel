const angel = require('../../utils/angel')

const FLIP_DURATION = 1800

Page({
  data: {
    phase: 'idle', // idle | flipping | done
    question: '',
    decision: '',
    message: ''
  },

  onQuestionInput(e) {
    this.setData({ question: e.detail.value })
  },

  onAsk() {
    if (this.data.phase === 'flipping') return
    this.setData({ phase: 'flipping', decision: '', message: '' })

    // 保证硬币至少转满一段时间，即使未来的 AI 接口更快/更慢，动画节奏都稳定
    const minSpin = new Promise((resolve) => setTimeout(resolve, FLIP_DURATION))
    Promise.all([angel.getAdvice(this.data.question), minSpin]).then(([advice]) => {
      this.setData({
        phase: 'done',
        decision: advice.decision,
        message: advice.message
      })
      wx.vibrateShort({ type: 'light', fail: () => {} })
    })
  }
})
