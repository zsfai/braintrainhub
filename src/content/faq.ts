import type { FaqItem } from '../lib/seo-schemas';

/** 全站共用 FAQ（首页摘要 + /faq/ 详情），便于 SEO/GEO 一致 */
export const SITE_FAQS: FaqItem[] = [
  {
    question: 'BrainTrainLab 是医疗或心理治疗网站吗？',
    answer:
      '不是。本站提供认知训练工具、行为与认知科学科普及可执行习惯计划，不构成医疗、心理咨询或诊断建议。若有持续困扰，请寻求合格专业人士帮助。',
  },
  {
    question: '刷短视频后注意力变差，可以先做什么？',
    answer:
      '优先做两件事：收束数字环境（减少随手可点的短视频入口），以及用短时间可完成的训练建立节律，例如专注计时或舒尔特方格轻量练习，再配合原理科普理解机制。',
  },
  {
    question: '网站上的训练成绩保存在哪里？',
    answer:
      '各工具的最近成绩与会话摘要保存在你的浏览器 localStorage 中，不上传服务器。换设备或清空站点数据会丢失记录。',
  },
  {
    question: '舒尔特方格为什么要链到 schultetable.pro？',
    answer:
      '本站提供轻量舒尔特练习；毫秒级计时、多模式与打印等专业功能由 Schulte Table Pro 提供。链接名称为「舒尔特方格」，便于识别而非仅显示域名。',
  },
  {
    question: '数独为什么要链到 sudokux.pro？',
    answer:
      '本站提供轻量数独练习与本地成绩；技巧评级难度、教练提示、杀手数独与技巧百科由 SudokuX（Sudiku）提供。',
  },
  {
    question: '训练计划应如何入门？',
    answer:
      '若感觉失控明显，可从「7 日重置」停损；想系统推进可选「21 日专注重建」或「四周综合」。短而规律优于偶发猛练，且不要用加练惩罚自己。',
  },
];
