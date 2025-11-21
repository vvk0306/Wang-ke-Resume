import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone, Award, BookOpen, Briefcase, Video, PenTool } from 'lucide-react';
import Typewriter from './components/Typewriter';
import Section from './components/Section';
import { RESUME_DATA, TYPEWRITER_STRINGS, AVATAR_URL } from './constants';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-widest uppercase font-sans">
            {RESUME_DATA.name}
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">关于我</a>
            <a href="#experience" className="hover:text-indigo-600 transition-colors">经历</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">项目</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">联系</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Mimicking Image 1 Aesthetic */}
      <header id="about" className="min-h-screen flex flex-col justify-center relative pt-20">
        <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="order-2 md:order-1 space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              以用户为中心 <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 animate-gradient-text">
                创造有效设计
              </span>
            </h1>
            
            <div className="text-xl md:text-2xl text-gray-500 font-light h-16">
              我是 <span className="font-medium text-gray-900 border-b-2 border-indigo-200">{RESUME_DATA.name}</span>。
              <br />
              <Typewriter 
                strings={TYPEWRITER_STRINGS} 
                className="text-indigo-600 font-medium"
                typeSpeed={70}
              />
            </div>

            <p className="text-gray-600 max-w-lg leading-relaxed">
              {RESUME_DATA.summary}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-sm text-gray-700">
                <MapPin size={16} className="text-indigo-500" /> 武汉 / 深圳
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-sm text-gray-700">
                <BookOpen size={16} className="text-indigo-500" /> {RESUME_DATA.education.major}
              </div>
            </div>
          </div>

          {/* Right: Avatar */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
              <img 
                src={AVATAR_URL} 
                alt={RESUME_DATA.name} 
                className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>
        </div>
      </header>

      {/* Experience Section */}
      <Section id="experience" title="实习经历" className="bg-gray-50">
        <div className="space-y-12">
          {RESUME_DATA.experience.map((job, index) => (
            <div key={index} className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
              <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {job.company}
                  </h3>
                  <div className="text-indigo-600 font-medium mt-1 flex items-center gap-2">
                    <Briefcase size={16} /> {job.role}
                  </div>
                </div>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">
                  {job.period}
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base text-justify">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="项目经历">
        <div className="grid md:grid-cols-1 gap-8">
          {RESUME_DATA.projects.map((project, index) => (
            <div key={index} className="bg-indigo-900 text-white p-8 md:p-10 rounded-3xl overflow-hidden relative">
              {/* Decorative background circle */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-700 rounded-full opacity-50"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                    <p className="text-indigo-200 font-medium flex items-center gap-2">
                      <Video size={18} /> {project.role}
                    </p>
                  </div>
                  <span className="bg-indigo-800 px-4 py-1 rounded-full text-sm border border-indigo-700">
                    {project.period}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold mb-4 text-indigo-200 uppercase text-xs tracking-wider">工作内容</h4>
                    <ul className="space-y-3">
                      {project.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm md:text-base opacity-90">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0"></span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {project.results && (
                    <div className="bg-indigo-800/50 p-6 rounded-2xl border border-indigo-700">
                      <h4 className="font-bold mb-4 text-green-400 uppercase text-xs tracking-wider flex items-center gap-2">
                        <Award size={14} /> 核心成果
                      </h4>
                      <ul className="space-y-3">
                        {project.results.map((res, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm md:text-base">
                            <span className="mt-1.5 w-1.5 h-1.5 bg-green-400 rounded-full shrink-0"></span>
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills & Tools */}
      <Section title="技能 & 工具" className="bg-gray-50">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Core Skills */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <PenTool className="text-indigo-600" /> 专业技能
            </h3>
            <div className="flex flex-wrap gap-3">
              {RESUME_DATA.skills.map((skill, idx) => (
                <span key={idx} className="px-5 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm font-medium hover:border-indigo-300 hover:text-indigo-600 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="text-purple-600" /> 软件与工具
            </h3>
            <div className="flex flex-wrap gap-3">
              {RESUME_DATA.tools.map((tool, idx) => (
                <span key={idx} className="px-5 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg shadow-sm text-sm font-medium hover:shadow-md transition-all">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="mt-12 pt-12 border-t border-gray-200">
           <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">兴趣爱好</h3>
           <div className="flex gap-6 text-gray-600 flex-wrap">
             {RESUME_DATA.interests.map((interest, idx) => (
               <span key={idx} className="flex items-center gap-2">
                 <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
                 {interest}
               </span>
             ))}
           </div>
        </div>
      </Section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-gray-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">期待与您合作</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8 text-lg text-gray-300 mb-12">
            <a href={`tel:${RESUME_DATA.phone}`} className="flex items-center justify-center gap-3 hover:text-white transition-colors">
              <Phone size={20} /> {RESUME_DATA.phone}
            </a>
            <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center justify-center gap-3 hover:text-white transition-colors">
              <Mail size={20} /> {RESUME_DATA.email}
            </a>
          </div>
          <div className="text-sm text-gray-600">
            © {new Date().getFullYear()} {RESUME_DATA.name}. 版权所有.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;