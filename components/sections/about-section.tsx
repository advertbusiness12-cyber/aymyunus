'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

interface AboutSectionProps {
  isActive: boolean
}

const timeline = [
  {
    year: '2022',
    title: 'Started Web Development',
    description: 'Began learning web development and experimenting with coding projects.',
  },
  {
    year: '2023',
    title: 'First Real Projects',
    description: 'Built first real-time chat applications and personal website prototypes.',
  },
  {
    year: '2024-2026',
    title: 'Professional Growth',
    description: 'Focused on refining front-end skills, implementing interactive features, and professional projects.',
  },
]

export function AboutSection({ isActive }: AboutSectionProps) {
  if (!isActive) return null

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center px-4 md:px-6 py-20 overflow-y-auto no-scrollbar"
    >
      <div className="max-w-5xl w-full">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-widest">{'// ABOUT ME'}</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text">Who I Am</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Bio */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                About
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                I am a passionate web developer and tech enthusiast focused on creating 
                interactive, user-friendly applications. I enjoy building projects that 
                blend design with functionality and bring ideas to life through code.
              </p>
            </div>

            <div className="glass p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Education & Background
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Self-taught in web development with hands-on experience in front-end 
                and back-end technologies, including real-time applications and 
                database management.
              </p>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-4">
              <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Nigeria</span>
              </div>
              <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Full-Stack Developer</span>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h4 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-secondary" />
              Career Timeline
            </h4>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
              
              {/* Timeline items */}
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.2 }}
                    className="relative pl-10"
                  >
                    {/* Dot */}
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full glass flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    
                    {/* Content */}
                    <div className="glass p-4 rounded-lg">
                      <span className="text-primary font-mono text-sm">{item.year}</span>
                      <h5 className="text-foreground font-semibold mt-1">{item.title}</h5>
                      <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
