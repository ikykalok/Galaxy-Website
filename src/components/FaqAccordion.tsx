import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HelpCircle, Plus } from 'lucide-react'
import { GALAXY_FAQS } from '../data/faq'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GALAXY_FAQS[0].id)

  const toggle = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="mx-auto mt-20 w-full max-w-4xl scroll-mt-28 px-4 sm:mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0EA5E9]/20 bg-[#F0F9FF] px-4 py-1 text-xs font-semibold text-[#0369A1]">
          <HelpCircle className="h-3.5 w-3.5" strokeWidth={2.25} />
          Questions &amp; Straight Answers
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#141518] sm:text-5xl">
          Got Questions? Covered.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#52555E] sm:text-base">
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
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: 'spring',
                stiffness: 250,
                damping: 22,
                delay: idx * 0.04,
              }}
              className={`overflow-hidden rounded-[22px] border transition-colors duration-200 ${
                isOpen
                  ? 'border-[#4F46E5]/25 bg-[#F8F9FF] shadow-sm'
                  : 'border-[#141518]/10 bg-white shadow-2xs hover:border-[#141518]/20'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="font-display text-base font-bold text-[#141518] sm:text-lg">
                  {item.question}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? 'border-[#4F46E5]/30 bg-[#4F46E5] text-white'
                      : 'border-[#141518]/10 bg-[#FAFAF8] text-[#141518]'
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { type: 'spring', stiffness: 280, damping: 28 },
                      opacity: { duration: 0.2 },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#141518]/8 px-5 pb-5 pt-3.5 sm:px-6">
                      <p className="text-sm font-medium leading-relaxed text-[#52555E] sm:text-base">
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
    </section>
  )
}
