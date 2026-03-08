'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Code, Server, Database, Layers, Palette, Terminal } from 'lucide-react'

interface SkillsSectionProps {
  isActive: boolean
}

const skills = [
  { name: 'HTML', level: 95, category: 'frontend', icon: Code },
  { name: 'CSS', level: 90, category: 'frontend', icon: Palette },
  { name: 'JavaScript', level: 85, category: 'frontend', icon: Terminal },
  { name: 'Python (Flask)', level: 80, category: 'backend', icon: Server },
  { name: 'Databases', level: 85, category: 'backend', icon: Database },
  { name: 'Full-Stack Projects', level: 90, category: 'fullstack', icon: Layers },
]

const categories = [
  { id: 'all', name: 'All Skills' },
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend' },
  { id: 'fullstack', name: 'Full-Stack' },
]

export function SkillsSection({ isActive }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [animateSkills, setAnimateSkills] = useState(false)

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setAnimateSkills(true), 500)
      return () => clearTimeout(timer)
    } else {
      setAnimateSkills(false)
    }
  }, [isActive])

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory)

  if (!isActive) return null

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center px-4 md:px-6 py-20 overflow-y-auto no-scrollbar"
    >
      <div className="max-w-4xl w-full">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-widest">{'// EXPERTISE'}</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text">Skills & Technologies</h3>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'glass text-muted-foreground hover:text-foreground'
              }`}
              data-cursor-hover
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.name}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="glass p-5 rounded-xl group hover:scale-[1.02] transition-transform"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg glass flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-foreground">{skill.name}</span>
                  </div>
                  <span className="text-primary font-mono font-bold">{skill.level}%</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: animateSkills ? `${skill.level}%` : 0 }}
                    transition={{ duration: 1, delay: 0.6 + index * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                    style={{
                      boxShadow: '0 0 15px hsl(180 100% 50% / 0.4)',
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 grid md:grid-cols-3 gap-4"
        >
          <div className="glass p-4 rounded-xl text-center">
            <div className="text-3xl font-bold text-primary mb-1">3+</div>
            <div className="text-sm text-muted-foreground">Years Learning</div>
          </div>
          <div className="glass p-4 rounded-xl text-center">
            <div className="text-3xl font-bold text-secondary mb-1">10+</div>
            <div className="text-sm text-muted-foreground">Projects Built</div>
          </div>
          <div className="glass p-4 rounded-xl text-center">
            <div className="text-3xl font-bold text-accent mb-1">6+</div>
            <div className="text-sm text-muted-foreground">Technologies</div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
