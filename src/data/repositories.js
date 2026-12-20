import erbotImage from '@/assets/images/er-bot.png'
import erbotUsage from './er-bot-usage.md?raw'
import cesiumFireSenceImage from '@/assets/images/cfs-uav.png'
import trajectoryPredictionImage from '@/assets/images/tp-main.png'
import cfsCarImage from '@/assets/images/cfs-car.png'
import cfsMainImage from '@/assets/images/cfs-main.png'

/**
 * @param {string} id - 项目唯一标识符
 * @param {string} name - 项目名称
 * @param {string} type - 项目类型（desktop-app、github-pages）
 * @param {string} maintenance - 维护状态（active=公开维护、paused=暂停维护）
 * @param {string} description - 项目描述
 * @param {string} image - 项目图片路径
 * @param {string[]} gallery - 项目预览图列表（可选项）
 * @param {string} repoUrl - GitHub 仓库地址
 * @param {string} pagesUrl - GitHub Pages 地址（仅适用于 type 为 github-pages 的项目）
 * @param {string} downloadUrl - 下载地址（仅适用于 type 为 desktop-app 的项目）
 * @param {string} quicklyDownloadUrl - 快速下载地址（仅适用于 type 为 desktop-app 的项目）
 * @param {Array<{ version: string, date: string, url: string, notes: string }>} releases - 发布版本信息（仅适用于 type 为 desktop-app 的项目）
 * @param {string} usageMarkdown - 使用说明 Markdown 内容（仅适用于 type 为 desktop-app 的项目）
 */
export const repositories = [
  {
    id: 'exam-reminder-bot',
    name: '监考智能提醒系统',
    type: 'desktop-app',
    maintenance: 'active',
    description:
      '使用钉钉官方 Webhook，系统解析监考表，锁定每位老师的监考时间，通过钉钉群机器人提前就将监考信息通过钉钉推送给对应老师，避免老师忘记监考。',
    image: erbotImage,
    repoUrl: '',
    downloadUrl:
      'https://github.com/dreams-cauc/exam-reminder-bot/releases/download/v0.1.0/ExamMonitor-v0.1.0-win64-setup.exe',
    quicklyDownloadUrl:
      'https://gitee.com/dreams-cauc/exam-reminder-bot/releases/download/v0.1.0/ExamMonitor-v0.1.0-win64-setup.exe',
    releases: [
      {
        version: 'v0.1.0',
        date: '2026-11-05',
        url: 'https://github.com/dreams-cauc/exam-reminder-bot/releases/download/v0.1.0/ExamMonitor-v0.1.0-win64-setup.exe',
        notes: '首个发布版本',
      },
    ],
    usageMarkdown: erbotUsage,
  },

  {
    id: 'cesium-fire-scene',
    name: '基于Cesium的消防救援模拟系统',
    type: 'github-pages',
    maintenance: 'paused',
    description:
      '基于Cesium构建的火灾场景模拟系统，能够在三维地球上展示火灾的发生、蔓延和扑灭过程，提供直观的可视化效果，帮助用户更好地理解火灾的动态变化。',
    image: cesiumFireSenceImage,
    gallery: [cfsCarImage, cfsMainImage],
    repoUrl: 'https://github.com/STAR-dreams/cesium-fire-scene',
    pagesUrl: 'https://star-dreams.github.io/cesium-fire-scene',
    downloadUrl: '',
    quicklyDownloadUrl: '',
  },

  {
    id: 'TrajectoryPrediction',
    name: '四维航迹预测与优化系统 (FDTPO)',
    type: 'desktop-app',
    maintenance: 'paused',
    description:
      'FDTPO 是一个集航空数据可视化、ADS-B 航迹分析、四维航迹预测与优化于一体的智慧民航桌面应用系统。系统以中国民用航空局发布的 AIXM 5.1.1 航空情报数据为核心，结合 ADS-B 实际飞行轨迹和航班时刻表，实现从数据加载、可视化分析到统计预测与鲁棒优化的完整闭环。',
    image: trajectoryPredictionImage,
    repoUrl: 'https://github.com/STAR-dreams/TrajectoryPrediction',
    downloadUrl: '',
    quicklyDownloadUrl: '',
    releases: [],
    usageMarkdown: '',
  },
]
