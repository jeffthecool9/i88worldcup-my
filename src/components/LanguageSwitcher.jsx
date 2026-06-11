import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'
import { langLabels } from '../i18n/translations'

const langs = ['en', 'bm', 'zh']

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang()

  return (
    <motion.div
      className="fixed top-4 right-4 z-50 flex items-center gap-0.5 bg-ink/80 border border-white/10 rounded-full px-1 py-1 backdrop-blur-md"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className="relative px-3 py-1.5 rounded-full text-xs font-body font-semibold tracking-wide transition-colors duration-200"
          style={{ color: lang === l ? '#fff' : 'rgba(230,242,247,0.4)' }}
        >
          {lang === l && (
            <motion.div
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-brand/80"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{langLabels[l]}</span>
        </button>
      ))}
    </motion.div>
  )
}
