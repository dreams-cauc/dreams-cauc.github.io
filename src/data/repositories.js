import erbotImage from '@/assets/images/er-bot.png'

export const repositories = [
  {
    id: 'er-bot',
    name: '监考智能提醒系统',
    description:
      '使用钉钉官方 Webhook，系统解析监考表，锁定每位老师的监考时间，通过钉钉群机器人提前就将监考信息通过钉钉推送给对应老师，避免老师忘记监考。',
    image: erbotImage,
    repoUrl: '',
    downloadUrl:
      'https://github.com/dreams-cauc/exam-reminder-bot/releases/download/v0.1.0/ExamMonitor-v0.1.0-win64-setup.exe',
    quicklyDownloadUrl:
      'https://gitee.com/dreams-cauc/exam-reminder-bot/releases/download/v0.1.0/ExamMonitor-v0.1.0-win64-setup.exe',
  },
]
