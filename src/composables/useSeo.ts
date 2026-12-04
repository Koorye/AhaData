import { watch } from 'vue'
import { useI18n } from './useI18n'

/**
 * Keep the document head in step with the language switch. The static tags in
 * `index.html` are the English source of truth; this rewrites only what the
 * app owns (title, description, social copy, locale).
 */
const META = {
  en: {
    title: 'AhaData Group — Aha Data for Aha Moment',
    description:
      'AhaData Group is a research team at BAAI, building the data layer that aligns human intent and robot action through HumanCOIN and RoboCOIN.',
    social:
      'Aha Data for Aha Moment. Human intent and robot action, recorded as one signal.',
    locale: 'en_US',
  },
  zh: {
    title: 'AhaData Group — Aha Data for Aha Moment',
    description:
      'AhaData Group 是 BAAI 的一支研究团队，构建连接人类意图与机器人动作的数据层：HumanCOIN 与 RoboCOIN。',
    social: 'Aha Data for Aha Moment。让人类意图与机器人动作成为同一条信号。',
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
