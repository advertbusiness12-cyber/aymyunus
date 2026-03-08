'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Code, Database, Bot, MessageSquare, GraduationCap, Briefcase } from 'lucide-react'

interface ProjectsSectionProps {
  isActive: boolean
}

const projects = [
  {
    id: 1,
    title: 'Business Assistant Chatbot',
    description: 'Real-time chatbot helping businesses manage queries efficiently. Features intelligent response generation and seamless conversation flow.',
    longDescription: 'A comprehensive chatbot solution designed to help businesses automate customer interactions. Built with real-time messaging capabilities, intelligent query handling, and a robust backend for managing conversation history and analytics.',
    icon: Briefcase,
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Database'],
    color: 'primary',
    features: ['Real-time messaging', 'Query management', 'Analytics dashboard', 'Custom responses'],
  },
  {
    id: 2,
    title: 'LiveChat Bot',
    description: 'Interactive live chat application for real-time communication with modern UI and instant message delivery.',
    longDescription: 'A feature-rich live chat application enabling real-time communication between users and support teams. Includes typing indicators, read receipts, and message threading for organized conversations.',
    icon: MessageSquare,
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Database'],
    color: 'secondary',
    features: ['Instant messaging', 'Typing indicators', 'Message history', 'User presence'],
  },
  {
    id: 3,
    title: 'University FAQ Chatbot',
    description: 'Chatbot designed to answer student questions instantly, providing quick access to university information.',
    longDescription: 'An intelligent FAQ system built specifically for university environments. Students can get instant answers to common questions about admissions, courses, schedules, and campus facilities.',
    icon: GraduationCap,
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Database'],
    color: 'accent',
    features: ['Smart search', 'Category filtering', 'Admin panel', 'Analytics'],
  },
]

export function ProjectsSection({ isActive }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  if (!isActive) return null

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center px-4 md:px-6 py-20 overflow-y-auto no-scrollbar"
    >
      <div className="max-w-6xl w-full">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-widest">{'// MY WORK'}</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text">Featured Projects</h3>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Click on any project to learn more about its features and technologies
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            const colorClass = project.color === 'primary' 
              ? 'text-primary' 
              : project.color === 'secondary' 
                ? 'text-secondary' 
                : 'text-accent'
            const borderClass = project.color === 'primary'
              ? 'hover:border-primary/50'
              : project.color === 'secondary'
                ? 'hover:border-secondary/50'
                : 'hover:border-accent/50'

            return (
              <motion.div
                key={project.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.15 }}
                onClick={() => setSelectedProject(project)}
                className={`glass p-6 rounded-xl cursor-pointer transition-all duration-300 border border-transparent ${borderClass} hover:scale-[1.02] group`}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center mb-4 ${colorClass}`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-full bg-muted/50 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2 py-1 text-xs rounded-full bg-muted/50 text-muted-foreground">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Project detail modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-2xl p-6 md:p-8"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-muted/50 transition-colors"
                  data-cursor-hover
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-xl glass flex items-center justify-center ${
                    selectedProject.color === 'primary' 
                      ? 'text-primary' 
                      : selectedProject.color === 'secondary' 
                        ? 'text-secondary' 
                        : 'text-accent'
                  }`}>
                    <selectedProject.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-foreground">{selectedProject.title}</h4>
                    <p className="text-muted-foreground">Full-Stack Application</p>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4 text-primary" />
                    Overview
                  </h5>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-foreground mb-3">Key Features</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProject.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Database className="w-4 h-4 text-secondary" />
                    Technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-sm rounded-full glass text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    className="flex-1 py-3 rounded-xl glass neon-border text-primary font-medium hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                    data-cursor-hover
                  >
                    <Bot className="w-4 h-4" />
                    View Demo
                  </button>
                  <button
                    className="flex-1 py-3 rounded-xl glass border border-muted text-foreground font-medium hover:bg-muted/30 transition-colors flex items-center justify-center gap-2"
                    data-cursor-hover
                  >
                    <ExternalLink className="w-4 h-4" />
                    Source Code
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
