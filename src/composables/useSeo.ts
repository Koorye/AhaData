import { watch } from 'vue'
import { useI18n } from './useI18n'

/**
 * Keep the document head in step with the language switch. The static tags in
 * `index.html` are the English source of truth; this rewrites only what the
 * app owns (title, description, social copy, locale).
 */
const META = {
  en: {
    title: 'AhaData Group — A team for human and robot data',
    description:
      'AhaData Group is a research team at BAAI. We build HumanCOIN and RoboCOIN, the physiological and physical sides of manipulation, with capture and annotation around them.',
    social:
      'A research team at BAAI, building the data layer for human and robot manipulation.',
    locale: 'en_US',
  },
  zh: {
    title: 'AhaData Group — 做人类与机器人数据的团队',
    description:
      'AhaData Group 是 BAAI 的一支研究团队，构建 HumanCOIN 与 RoboCOIN 两个人类与机器人操作数据集，并延伸到采集、标注与评测。',
    social: 'BAAI 的一支研究团队，做人类与机器人操作数据的底层设施。',
    locale: 'zh_CN',
  },
} as const

function attr(selector: string, name: string, value: string) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(name, value)
}

export function initSeo() {
  const { lang } = useI18n()

  watch(
    lang,
    (value) => {
      const meta = META[value]
      document.title = meta.title
      attr('meta[name="description"]', 'content', meta.description)
      attr('meta[property="og:title"]', 'content', meta.title)
      attr('meta[property="og:description"]', 'content', meta.social)
      attr('meta[property="og:locale"]', 'content', meta.locale)
    },
    { immediate: true },
  )
}
