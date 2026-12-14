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
      className="mx-auto mt-20 w-full max-w-3xl scroll-mt-28 px-4 sm:mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="text-center"
      >
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Straight answers
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#4B5563] sm:text-base">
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
                delay: idx * 0.03,
              }}
              className={`overflow-hidden rounded-2xl transition-colors duration-200 ${
                isOpen
                  ? 'border-[1.5px] border-[#111111] bg-[#FDFBF5]'
                  : 'border border-[#111111]/[0.08] bg-white hover:border-[#111111]/20'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-base font-bold text-[#111111] sm:text-lg">
                  {item.question}
                </span>

                <span className="shrink-0 text-[#111111]">
                  {isOpen ? (
                    <Minus className="h-5 w-5" strokeWidth={1.8} />
                  ) : (
                    <Plus className="h-5 w-5" strokeWidth={1.8} />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { type: 'spring', stiffness: 280, damping: 28 },
                      opacity: { duration: 0.18 },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0.5">
                      <p className="text-sm font-medium leading-relaxed text-[#374151] sm:text-base">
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
