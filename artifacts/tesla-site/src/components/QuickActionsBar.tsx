import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MessageSquare, Calendar, X } from "lucide-react";

export function QuickActionsBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [questionText, setQuestionText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setVisible(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuestionText("");
    setQuestionOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {visible && !dismissed && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-black/10 shadow-2xl"
          >
            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
              <button
                onClick={() => setQuestionOpen(true)}
                className="flex items-center gap-2.5 flex-1 max-w-md"
              >
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={14} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-[#171a20]">Ask a Question</p>
                  <p className="text-xs text-[#171a20]/50 hidden sm:block">"What's Dog Mode?"</p>
                </div>
              </button>

              <div className="h-8 w-px bg-black/10 hidden sm:block" />

              <a
                href="https://www.tesla.com/drive"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 flex-1 max-w-xs"
              >
                <div className="w-8 h-8 rounded-full bg-[#3E6AE1] flex items-center justify-center flex-shrink-0">
                  <Calendar size={14} className="text-white" />
                </div>
                <p className="text-xs font-semibold text-[#171a20]">Schedule a Drive Today</p>
              </a>

              <button
                onClick={() => { setDismissed(true); setVisible(false); }}
                className="ml-auto flex-shrink-0 w-8 h-8 flex items-center justify-center text-[#171a20]/40 hover:text-[#171a20] transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {questionOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-0 sm:pb-8"
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setQuestionOpen(false)} />
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative w-full max-w-lg bg-white rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-lg font-semibold text-[#171a20]">Ask a Question</h3>
                <button
                  onClick={() => setQuestionOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-[#171a20]/40 hover:text-[#171a20]"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <input
                  autoFocus
                  type="text"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="e.g. What's Dog Mode? How do I activate Sentry Mode?"
                  className="w-full border-b-2 border-[#171a20]/20 focus:border-[#3E6AE1] outline-none py-3 text-[#171a20] text-sm placeholder:text-[#171a20]/30 transition-colors mb-5 bg-transparent"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 text-sm font-semibold bg-[#3E6AE1] text-white rounded-sm hover:bg-[#3E6AE1]/90 transition-colors"
                  >
                    Ask Tesla
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuestionOpen(false)}
                    className="px-6 py-3 text-sm font-medium text-[#171a20]/60 hover:text-[#171a20] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
