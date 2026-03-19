import { motion } from 'framer-motion'
import { Linkedin, Mail, MapPin, Code2, Database, Smartphone, Terminal } from 'lucide-react'
import Scene from './components/Scene'

function App() {
  const experiences = [
    {
      company: 'NuBank',
      role: 'Senior Software Engineer',
      period: 'June 2023 - Present',
      description: 'Engaged in full-stack development with Clojure and Flutter, contributing to the innovation and continuous improvement of the NuBank app.',
      icon: <Terminal className="w-6 h-6 text-blue-400" />
    },
    {
      company: 'The Ksquare Group',
      role: 'Software Engineer (Technical Group Lead)',
      period: 'July 2022 - June 2023',
      description: 'Led a team of over 15 professionals in multi-platform application development with Flutter, notably a portal for Miami-based hospitals.',
      icon: <Smartphone className="w-6 h-6 text-blue-400" />
    },
    {
      company: 'Econocom Gigigo',
      role: 'Sr Mobile Flutter Developer',
      period: 'August 2021 - April 2022',
      description: 'Engaged in mobile solution development and contributed to various projects enhancing company operations.',
      icon: <Smartphone className="w-6 h-6 text-blue-400" />
    },
    {
      company: 'Soluciones SIG',
      role: 'Software Engineer',
      period: 'November 2019 - November 2021',
      description: 'Developed solutions for DIF de Morelos, the government of Querétaro, and the government of Morelos, including web apps and mobile apps.',
      icon: <Code2 className="w-6 h-6 text-blue-400" />
    },
    {
      company: 'Badak',
      role: 'Full Stack Developer',
      period: 'November 2020 - June 2021',
      description: 'Focused on mobile application development with Flutter and native technologies, as well as web apps using the MERN stack. Client project involving React, Java Spring, and PostgreSQL.',
      icon: <Database className="w-6 h-6 text-blue-400" />
    },
    {
      company: 'Fobutec',
      role: 'Software Engineer',
      period: 'February 2017 - November 2019',
      description: 'Contributed to web and app design solutions, enhancing the digital presence and operational efficiencies of clients in the Mexico City area.',
      icon: <Code2 className="w-6 h-6 text-blue-400" />
    }
  ]

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30 font-sans overflow-x-hidden">
      <Scene />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:px-12">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="min-h-[80vh] flex flex-col justify-center pt-20"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-24 h-24 bg-blue-500/20 rounded-full blur-3xl absolute -top-10 -left-10"
          />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Raúl Fuentes</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
            Senior Software Engineer specialized in Flutter, Clojure, and Full-Stack Development.
          </p>
          
          <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-10">
            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-sm">
              <MapPin className="w-4 h-4 text-blue-400" />
              Mexico City, Mexico
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-sm">
              <Mail className="w-4 h-4 text-blue-400" />
              raul@fuentesblan.co
            </div>
          </div>

          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/raúl-fuentes" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-slate-900/80 hover:bg-blue-600/20 rounded-full border border-slate-800 transition-all hover:scale-110 hover:-translate-y-1">
              <Linkedin className="w-6 h-6 text-slate-300 hover:text-blue-400" />
            </a>
            <a href="mailto:raul@fuentesblan.co" 
               className="p-3 bg-slate-900/80 hover:bg-blue-600/20 rounded-full border border-slate-800 transition-all hover:scale-110 hover:-translate-y-1">
              <Mail className="w-6 h-6 text-slate-300 hover:text-blue-400" />
            </a>
          </div>
        </motion.section>

        {/* About Section */}
        <motion.section 
          {...fadeIn}
          viewport={{ once: true }}
          whileInView="animate"
          initial="initial"
          className="py-20"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-white">
            <span className="w-8 h-[2px] bg-blue-500"></span>
            Professional Summary
          </h2>
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-8 shadow-2xl hover:border-blue-500/30 transition-colors">
            <p className="text-lg leading-relaxed text-slate-300">
              A dedicated full-time software developer and tech enthusiast, constantly seeking new knowledge and
              eager to tackle technological challenges. With solid experience in full-stack development, I have
              led teams and contributed to the success of projects in diverse sectors, from healthcare to
              governmental solutions.
            </p>
          </div>
        </motion.section>

        {/* Experience Section */}
        <motion.section 
          className="py-20"
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4 text-white">
            <span className="w-8 h-[2px] bg-blue-500"></span>
            Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="md:grid md:grid-cols-4 md:gap-8 items-start relative group">
                  <div className="absolute left-0 top-2 md:relative md:top-0 md:col-span-1 md:text-right hidden md:block">
                    <span className="text-sm font-medium text-blue-400 mt-1 block">{exp.period}</span>
                  </div>
                  
                  <div className="hidden md:flex absolute left-[25%] -ml-[17px] top-1 items-center justify-center w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-700 group-hover:border-blue-500 transition-colors z-10">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  </div>

                  <div className="md:col-span-3 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      {exp.icon}
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    </div>
                    <div className="text-blue-400 font-medium mb-1 md:hidden">{exp.period}</div>
                    <h4 className="text-lg text-slate-400 mb-4">{exp.company}</h4>
                    <p className="text-slate-300 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Timeline line */}
            <div className="hidden md:block absolute left-[25%] top-[60%] bottom-0 w-[2px] bg-gradient-to-b from-slate-800 via-slate-800 to-transparent -z-10 h-full" />
          </div>
        </motion.section>

        {/* Education & Languages */}
        <div className="grid md:grid-cols-2 gap-8 py-20">
          <motion.section 
            {...fadeIn}
            viewport={{ once: true }}
            whileInView="animate"
            initial="initial"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              <span className="w-6 h-[2px] bg-blue-500"></span>
              Education
            </h2>
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">Bachelor of Engineering</h3>
              <p className="text-blue-400 mb-2">Computer Systems Engineering</p>
              <p className="text-slate-400">2016 - 2021</p>
            </div>
          </motion.section>

          <motion.section 
            {...fadeIn}
            viewport={{ once: true }}
            whileInView="animate"
            initial="initial"
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              <span className="w-6 h-[2px] bg-blue-500"></span>
              Languages
            </h2>
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6">
              <ul className="space-y-4">
                <li className="flex justify-between items-center">
                  <span className="text-white">Spanish</span>
                  <span className="text-blue-400 text-sm bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Native</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-white">English</span>
                  <span className="text-blue-400 text-sm bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Full Professional</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-white">Portuguese</span>
                  <span className="text-slate-400 text-sm bg-slate-800 px-3 py-1 rounded-full border border-slate-700">Limited Working</span>
                </li>
              </ul>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default App
