import React, { useState, useEffect, useRef } from "react";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef(null);

  const skillCategories = [
    {
      category: "Frontend",
      icon: "🖥️",
      skills: [
        { name: "HTML", level: 95, icon: "🔶" },
        { name: "CSS", level: 90, icon: "🎨" },
        { name: "JavaScript", level: 88, icon: "⚡" },
        { name: "React.js", level: 85, icon: "⚛️" },
        { name: "Tailwind CSS", level: 92, icon: "💨" },
      ]
    },
    {
      category: "Cross-Platform",
      icon: "📱",
      skills: [
        { name: "Flutter", level: 82, icon: "💙" },
        { name: "Dart", level: 80, icon: "🎯" },
        { name: "Mobile Development", level: 78, icon: "📲" },
        { name: "Responsive Design", level: 90, icon: "🔄" },
      ]
    },
    {
      category: "Backend & Database",
      icon: "⚙️",
      skills: [
        { name: "Firebase", level: 85, icon: "🔥" },
        { name: "Firestore", level: 80, icon: "🗄️" },
        { name: "Authentication", level: 83, icon: "🔐" },
        { name: "Cloud Functions", level: 75, icon: "☁️" },
        { name: "Real-time Database", level: 78, icon: "⚡" },
      ]
    },
    {
      category: "Tools & Others",
      icon: "🛠️",
      skills: [
        { name: "Git", level: 80, icon: "📚" },
        { name: "Figma", level: 75, icon: "🎨" },
        { name: "VS Code", level: 95, icon: "🔷" },
        { name: "Android Studio", level: 90, icon: "▲" },
        
      ]
    }
  ];

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const SkillCard = ({ skill, index }) => {
    const [isCardVisible, setIsCardVisible] = useState(false);

    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => {
          setIsCardVisible(true);
        }, index * 80);
        return () => clearTimeout(timer);
      }
    }, [isVisible, index]);

    return (
      <div
        className={`group p-4 bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-lg hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/10 transform ${
          isCardVisible 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-6 opacity-0'
        }`}
        style={{ 
          transitionDelay: `${index * 80}ms`,
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="text-xl transform transition-transform duration-300 group-hover:scale-110">
              {skill.icon}
            </div>
            <h3 className="text-gray-900 dark:text-white font-semibold text-sm">
              {skill.name}
            </h3>
          </div>
          <span className="text-cyan-600 dark:text-cyan-400 font-bold text-sm">
            {skill.level}%
          </span>
        </div>
        
        {/* Compact progress bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-cyan-500 to-cyan-600 dark:from-cyan-400 dark:to-cyan-600 h-1.5 rounded-full transition-all duration-1000 ease-out group-hover:shadow-md group-hover:shadow-cyan-400/20 transform origin-left"
            style={{ 
              width: isCardVisible ? `${skill.level}%` : '0%',
              transition: `width 0.8s ease-out ${index * 80 + 200}ms`
            }}
          ></div>
        </div>
      </div>
    );
  };

  const CategorySection = ({ category, index }) => {
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);

    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => {
          setIsHeaderVisible(true);
        }, index * 100);
        return () => clearTimeout(timer);
      }
    }, [isVisible, index]);

    return (
      <div className="mb-12">
        <div className={`flex items-center space-x-3 mb-6 transform transition-all duration-500 ${
          isHeaderVisible ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
        }`}>
          <span className="text-xl">{category.icon}</span>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.category}</h3>
          <div className={`flex-1 h-0.5 bg-cyan-600 dark:bg-cyan-400 transform origin-left transition-all duration-700 ${
            isHeaderVisible ? 'scale-x-100' : 'scale-x-0'
          }`}></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {category.skills.map((skill, skillIndex) => (
            <SkillCard 
              key={skill.name} 
              skill={skill} 
              index={skillIndex}
            />
          ))}
        </div>
      </div>
    );
  };

  const CompactSummary = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 800);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className={`mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 transform transition-all duration-700 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}>
        <div className="text-center p-4 bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-lg hover:border-cyan-400/30 transition-all duration-300 hover:scale-105">
          <div className="text-2xl mb-2">🌐</div>
          <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-1">Frontend</h4>
          <p className="text-gray-600 dark:text-gray-400 text-xs">React, Responsive Design</p>
        </div>
        
        <div className="text-center p-4 bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-lg hover:border-cyan-400/30 transition-all duration-300 hover:scale-105">
          <div className="text-2xl mb-2">📱</div>
          <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-1">Mobile</h4>
          <p className="text-gray-600 dark:text-gray-400 text-xs">Flutter & Dart</p>
        </div>
        
        <div className="text-center p-4 bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-lg hover:border-cyan-400/30 transition-all duration-300 hover:scale-105">
          <div className="text-2xl mb-2">🔥</div>
          <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-1">Backend</h4>
          <p className="text-gray-600 dark:text-gray-400 text-xs">Firebase & APIs</p>
        </div>
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="skills" className="py-16 px-6 bg-gray-50 dark:bg-[#0d0d0d] relative overflow-hidden">
      {/* Simplified background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-24 h-24 bg-cyan-400/10 dark:bg-cyan-400/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-400/5 dark:bg-purple-400/5 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Compact Section Header */}
        <div className="text-center mb-12">
          <div className={`inline-flex items-center space-x-2 bg-cyan-600/10 dark:bg-cyan-400/10 border border-cyan-600/30 dark:border-cyan-400/30 rounded-full px-3 py-1 mb-3 transform transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-ping"></div>
            <span className="text-cyan-600 dark:text-cyan-400 text-xs font-medium">Technical Stack</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 transform transition-all duration-500 delay-100 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Skills & <span className="text-cyan-600 dark:text-cyan-400">Tech</span>
          </h2>
          <p className={`text-gray-600 dark:text-gray-400 text-sm max-w-xl mx-auto transform transition-all duration-500 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Full-stack expertise in modern web, mobile, and backend technologies
          </p>
        </div>

        {/* Skills Grid - More Compact */}
        <div className="space-y-10">
          {skillCategories.map((category, index) => (
            <CategorySection 
              key={category.category} 
              category={category} 
              index={index}
            />
          ))}
        </div>

        {/* Compact Summary */}
        <CompactSummary />

        {/* Compact Additional Info */}
        <div className={`mt-10 text-center transform transition-all duration-700 delay-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="inline-flex items-center justify-center gap-4 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 dark:from-cyan-400/10 dark:to-purple-400/10 border border-cyan-600/20 dark:border-cyan-400/20 rounded-xl p-4 max-w-md mx-auto">
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse delay-150"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse delay-300"></div>
            </div>
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm">Exploring Advanced Firebase</span>
          </div>
        </div>
      </div>
    </section>
  );
}