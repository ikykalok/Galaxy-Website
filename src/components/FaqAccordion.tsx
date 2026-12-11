import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { GALAXY_FAQS } from '../data/faq'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GALAXY_FAQS[0].id)

  const toggle = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="mx-auto mt-24 w-full max-w-4xl scroll-mt-24 px-5 sm:mt-28 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <div className="mx-auto flex max-w-xs items-center justify-center gap-3">
          <span className="h-px flex-1 bg-[#2B3325]/20" />
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            Questions &amp; Answers
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/20" />
        </div>
        <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Got Questions? Covered.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Everything you need to know about Galaxy, APK safety, privacy, and
          automatic updates.
        </p>
      </motion.div>

      <div className="mt-10 divide-y divide-[#2B3325]/16 border-y border-[#2B3325]/16">
        {GALAXY_FAQS.map((item) => {
          const isOpen = openId === item.id
          return (
            <div key={item.id} className="transition-colors">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
              >
                <span className="font-display text-base font-normal tracking-[-0.01em] text-[#2B3325] sm:text-lg">
                  {item.question}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? 'border-[#3F5036] bg-[#3F5036] text-[#F1F3E2]'
                      : 'border-[#2B3325]/35 bg-transparent text-[#2B3325]'
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={1.6} />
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
                    <div className="pb-6 pr-12">
                      <p className="text-sm leading-[1.7] text-[#5F6D56] sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
