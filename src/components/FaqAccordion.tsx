import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { GALAXY_FAQS } from '../data/faq'
import { OSWindow } from './OSWindow'
import { PixelFaqIcon } from './PixelIcons'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GALAXY_FAQS[0].id)

  const toggle = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id))
  }

  return (
    <div id="faq" className="scroll-mt-20">
      <OSWindow
        title="FAQ.TXT — STRAIGHT ANSWERS"
        badge="HELP"
        icon={<PixelFaqIcon className="h-4 w-4" />}
      >
        <div className="text-center">
          <span className="inline-block border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.05em] text-[#FFFBF2]">
            QUESTIONS &amp; ANSWERS
          </span>
          <h2 className="mt-3.5 font-pixel text-[24px] uppercase leading-[1.3] text-[#1E1410] sm:text-[32px]">
            STRAIGHT ANSWERS
          </h2>
          <p className="mx-auto mt-2 max-w-xl font-mono-os text-[13px] leading-[22px] text-[#6B5649] sm:text-[14px]">
            Everything you need to know about Galaxy, APK safety, privacy, and
            automatic updates.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-3xl space-y-3">
          {GALAXY_FAQS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className={`overflow-hidden border-2 border-[#1E1410] transition-colors ${
                  isOpen
                    ? 'bg-[#FFFBF2] shadow-[3px_3px_0px_#1E1410]'
                    : 'bg-[#F5ECDC] hover:bg-[#FFFBF2]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left sm:px-5 sm:py-4"
                >
                  <span className="flex items-center gap-2.5 font-pixel text-[13px] uppercase leading-[20px] text-[#1E1410] sm:text-[14px]">
                    {isOpen && (
                      <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#6E1D2B]" />
                    )}
                    <span>{item.question}</span>
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#1E1410] ${
                      isOpen
                        ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                        : 'bg-[#FFFBF2] text-[#1E1410]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t-2 border-[#1E1410]/20 px-4 pb-4 pt-3 sm:px-5">
                        <p className="font-mono-os text-[13px] leading-[22px] text-[#1E1410] sm:text-[14px]">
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
      </OSWindow>
    </div>
  )
}
