import React, { useState, useEffect } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = [
    "Full-Stack Developer", 
    "React Specialist", 
    "Flutter Developer", 
    "Firebase Expert",
    "UI/UX Enthusiast"
  ];

  // PNG icons from public folder with realistic fade patterns
  const techIcons = [
    { 
      icon: "/icons/react.png", 
      name: "React", 
      baseDelay: 0, 
      duration: 8 
    },
    { 
      icon: "/icons/firebase-1.png", 
      name: "Firebase", 
      baseDelay: 6, 
      duration: 9 
    },
    { 
      icon: "/icons/javascript.png", 
      name: "JavaScript", 
      baseDelay: 2, 
      duration: 6 
    },
    { 
      icon: "/icons/flutter.png", 
      name: "Flutter", 
      baseDelay: 4, 
      duration: 8 
    },
    { 
      icon: "/icons/css-3.png", 
      name: "Tailwind", 
      baseDelay: 1, 
      duration: 10 
    },
    
  
  ];

  // Strategic main icons with enhanced fading
  const mainIcons = [
    {
      icon: "/icons/react.png",
      position: "top-16 left-8",
      delay: '0s',
      duration: '12s',
      size: 'w-16 h-16'
    },
    {
      icon: "/icons/flutter.png",
      position: "top-12 right-12",
      delay: '4s',
      duration: '14s',
      size: 'w-14 h-14'
    },
    {
      icon: "/icons/firebase.png",
      position: "bottom-20 left-10",
      delay: '8s',
      duration: '10s',
      size: 'w-18 h-18'
    },
    {
      icon: "/icons/javascript.png",
      position: "bottom-16 right-16",
      delay: '2s',
      duration: '16s',
      size: 'w-12 h-12'
    },
    {
      icon: "/icons/target.png",
      position: "top-1/2 left-5",
      delay: '6s',
      duration: '13s',
      size: 'w-14 h-14'
    },
    {
      icon: "/icons/coding.png",
      position: "top-1/2 right-8",
      delay: '10s',
      duration: '11s',
      size: 'w-12 h-12'
    }
  ];

  // Typewriter effect (keep the same)
  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.substring(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentWord.substring(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWordIndex, words]);

  // Function to generate random positions
  const getRandomPosition = (index) => {
    const top = 10 + (Math.random() * 80);
    const left = 5 + (Math.random() * 90);
    const size = 24 + (Math.random() * 36);
    return { top, left, size };
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center bg-[#0a0a0a] relative overflow-hidden px-6"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute top-3/4 left-1/3 w-48 h-48 bg-cyan-400/5 rounded-full blur-3xl animate-pulse delay-1500"></div>
      </div>

      {/* Realistic Fading Tech Icons with PNG */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {techIcons.map((tech, index) => {
          const position = getRandomPosition(index);
          return (
            <div
              key={`${tech.name}-${index}`}
              className="absolute animate-realistic-fade"
              style={{
                top: `${position.top}%`,
                left: `${position.left}%`,
                animationDelay: `${tech.baseDelay + (index * 0.5)}s`,
                animationDuration: `${tech.duration}s`
              }}
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="opacity-20 hover:opacity-30 transition-opacity duration-1000"
                style={{
                  width: `${position.size}px`,
                  height: `${position.size}px`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Strategic Main Icons with PNG */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mainIcons.map((iconConfig, index) => (
          <div
            key={index}
            className={`absolute hidden lg:block animate-gentle-fade ${iconConfig.position}`}
            style={{
              animationDelay: iconConfig.delay,
              animationDuration: iconConfig.duration
            }}
          >
            <img
              src={iconConfig.icon}
              alt={iconConfig.position}
              className={`opacity-25 hover:opacity-35 transition-opacity duration-1000 ${iconConfig.size}`}
            />
          </div>
        ))}
      </div>

      {/* Rest of your content remains the same */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Welcome badge */}
        <div className="inline-flex items-center space-x-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-2 mb-8">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
          <span className="text-cyan-400 text-sm font-medium">Welcome to my portfolio</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6">
          Hi, I'm{" "}
          <span className="text-cyan-400 relative inline-block">
            Alyaan
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-cyan-400 transform scale-x-0 animate-grow-line origin-left"></span>
          </span>
        </h1>

        {/* Animated subtitle */}
        <div className="h-20 md:h-24 flex items-center justify-center mb-6">
          <p className="text-gray-300 text-xl md:text-2xl lg:text-3xl font-medium">
            I am a{" "}
            <span className="text-cyan-300 font-semibold min-w-[280px] inline-block text-left">
              {displayText}
              <span className="inline-block w-1 h-8 bg-cyan-300 ml-1 animate-blink"></span>
            </span>
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
          I create <span className="text-cyan-300 font-medium">beautiful, responsive web applications</span> with React, 
          build <span className="text-cyan-300 font-medium">cross-platform mobile apps</span> using Flutter, 
          and develop <span className="text-cyan-300 font-medium">scalable backend solutions</span> with Firebase.
        </p>

        {/* Tech Stack Highlights - You can also use your PNG icons here if you want */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {techIcons.slice(0, 6).map((tech) => (
            <div 
              key={tech.name}
              className="px-4 py-2 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-cyan-300 text-sm font-medium hover:bg-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300 hover:scale-105 backdrop-blur-sm flex items-center gap-2"
            >
              <img 
                src={tech.icon} 
                alt={tech.name} 
                className="w-4 h-4"
              />
              {tech.name}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-cyan-400 text-black font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-400/30 hover:scale-105 backdrop-blur-sm"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>View My Projects</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-300 group-hover:from-cyan-300 group-hover:to-cyan-200 transition-all duration-300"></div>
          </a>
          
          <a
            href="#contact"
            className="group px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400 hover:text-black transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 flex items-center space-x-2 backdrop-blur-sm"
          >
            <span>Get In Touch</span>
            <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Keep the same styles */}
      <style jsx>{`
        @keyframes grow-line {
          to {
            transform: scaleX(1);
          }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes realistic-fade {
          0% {
            opacity: 0;
            transform: translateY(0px) scale(0.8);
          }
          10% {
            opacity: 0.1;
            transform: translateY(-5px) scale(0.9);
          }
          25% {
            opacity: 0.25;
            transform: translateY(-10px) scale(1);
          }
          50% {
            opacity: 0.3;
            transform: translateY(-15px) scale(1.05);
          }
          75% {
            opacity: 0.2;
            transform: translateY(-10px) scale(1);
          }
          90% {
            opacity: 0.1;
            transform: translateY(-5px) scale(0.9);
          }
          100% {
            opacity: 0;
            transform: translateY(0px) scale(0.8);
          }
        }
        @keyframes gentle-fade {
          0% {
            opacity: 0.05;
            transform: scale(1) translateY(0px);
          }
          20% {
            opacity: 0.2;
            transform: scale(1.02) translateY(-2px);
          }
          40% {
            opacity: 0.3;
            transform: scale(1.05) translateY(-4px);
          }
          60% {
            opacity: 0.25;
            transform: scale(1.03) translateY(-2px);
          }
          80% {
            opacity: 0.15;
            transform: scale(1.01) translateY(-1px);
          }
          100% {
            opacity: 0.05;
            transform: scale(1) translateY(0px);
          }
        }
        
        .animate-grow-line {
          animation: grow-line 1s ease-out 0.5s forwards;
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
        .animate-realistic-fade {
          animation: realistic-fade 8s ease-in-out infinite;
        }
        .animate-gentle-fade {
          animation: gentle-fade 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}