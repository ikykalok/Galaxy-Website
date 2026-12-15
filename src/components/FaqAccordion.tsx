import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { GALAXY_FAQS } from '../data/faq'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GALAXY_FAQS[0].id)

  const toggle = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-4xl scroll-mt-24 px-4 pt-12 lg:pt-[88px]"
    >
      <div className="border-t-2 border-[#1b150d] pt-12 lg:pt-[88px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.2 }}
          className="text-center"
        >
          <span className="inline-block bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
            QUESTIONS &amp; ANSWERS
          </span>
          <h2 className="mt-4 font-display text-[36px] uppercase leading-[1.15] tracking-[0.01em] text-[#1b150d] sm:text-[48px] sm:leading-[58px] sm:tracking-[0.48px]">
            STRAIGHT ANSWERS
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[25.5px] text-[#1b150d]">
            Everything you need to know about Galaxy, APK safety, privacy, and
            automatic updates.
          </p>
        </motion.div>

        <div className="mt-9 space-y-3.5">
          {GALAXY_FAQS.map((item, idx) => {
            const isOpen = openId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.18,
                  delay: idx * 0.025,
                }}
                className={`overflow-hidden rounded-[8px] transition-all duration-150 ${
                  isOpen
                    ? 'border-2 border-[#1b150d] bg-white shadow-[4px_4px_0px_#1b150d]'
                    : 'border border-[#1b150d] bg-[#f1eadc] hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="flex items-center gap-3 font-display text-[20px] uppercase leading-[26px] tracking-[0.2px] text-[#1b150d] sm:text-[22px]">
                    {isOpen && (
                      <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#d8202a]" />
                    )}
                    <span>{item.question}</span>
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[#1b150d] ${
                      isOpen
                        ? 'bg-[#d8202a] text-white'
                        : 'bg-white text-[#1b150d]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#1b150d]/25 px-5 pb-5 pt-3.5 sm:px-6">
                        <p className="text-[15px] leading-[25.5px] text-[#1b150d]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
