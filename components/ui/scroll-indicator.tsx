'use client'

import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface ScrollIndicatorProps {
  currentSection: number
  totalSections: number
  onNavigate: (section: number) => void
}

export function ScrollIndicator({ currentSection, totalSections, onNavigate }: ScrollIndicatorProps) {
  const canGoUp = currentSection > 0
  const canGoDown = currentSection < totalSections - 1

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4"
    >
      {/* Scroll Up Button */}
      <motion.button
        onClick={() => canGoUp && onNavigate(currentSection - 1)}
        className={`w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300 ${
          canGoUp 
            ? 'text-primary hover:bg-primary/20 cursor-pointer neon-border' 
            : 'text-muted-foreground/30 cursor-not-allowed'
        }`}
        whileHover={canGoUp ? { scale: 1.1, y: -2 } : {}}
        whileTap={canGoUp ? { scale: 0.95 } : {}}
        data-cursor-hover={canGoUp}
      >
        <motion.div
          animate={canGoUp ? { y: [0, -3, 0] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronUp className="w-6 h-6" />
        </motion.div>
      </motion.button>

      {/* Section Dots */}
      <div className="flex flex-col items-center gap-3 py-4">
        {Array.from({ length: totalSections }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => onNavigate(index)}
            className="relative group"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            data-cursor-hover
          >
            <motion.div
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                currentSection === index 
                  ? 'bg-primary shadow-[0_0_10px_var(--primary)]' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              animate={currentSection === index ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Active indicator ring */}
            {currentSection === index && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0 -m-1 rounded-full border border-primary/50"
              />
            )}

            {/* Tooltip */}
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute right-8 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-mono text-primary whitespace-nowrap glass rounded"
            >
              {['INTRO', 'ABOUT', 'PROJECTS', 'SKILLS', 'CONTACT'][index]}
            </motion.span>
          </motion.button>
        ))}
      </div>

      {/* Scroll Down Button */}
      <motion.button
        onClick={() => canGoDown && onNavigate(currentSection + 1)}
        className={`w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300 ${
          canGoDown 
            ? 'text-primary hover:bg-primary/20 cursor-pointer neon-border' 
            : 'text-muted-foreground/30 cursor-not-allowed'
        }`}
        whileHover={canGoDown ? { scale: 1.1, y: 2 } : {}}
        whileTap={canGoDown ? { scale: 0.95 } : {}}
        data-cursor-hover={canGoDown}
      >
        <motion.div
          animate={canGoDown ? { y: [0, 3, 0] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.button>

      {/* Progress Line */}
      <div className="absolute left-1/2 top-12 bottom-12 w-px bg-muted-foreground/10 -z-10">
        <motion.div
          className="w-full bg-gradient-to-b from-primary via-secondary to-accent"
          style={{ 
            height: `${(currentSection / (totalSections - 1)) * 100}%`,
            transition: 'height 0.8s cubic-bezier(0.65, 0, 0.35, 1)'
          }}
        />
      </div>
    </motion.div>
  )
}
