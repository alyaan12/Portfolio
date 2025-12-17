import React, { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationIdRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Create confetti effect
      createConfetti();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  // Intersection Observer for animation triggers
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          initParticles();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  // Floating particles animation
  const initParticles = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    particlesRef.current = [];
    const particleCount = 30;
    const colors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981'];

    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width / dpr,
        y: Math.random() * canvas.height / dpr,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.3 + 0.1,
        originalX: Math.random() * canvas.width / dpr,
        originalY: Math.random() * canvas.height / dpr,
        waveAmplitude: Math.random() * 20 + 10,
        waveFrequency: Math.random() * 0.02 + 0.01
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      
      const time = Date.now() * 0.001;
      
      particlesRef.current.forEach(particle => {
        // Update position with wave motion
        particle.x = particle.originalX + Math.sin(time * particle.waveFrequency) * particle.waveAmplitude;
        particle.y = particle.originalY + Math.cos(time * particle.waveFrequency) * particle.waveAmplitude;
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
        
        // Draw glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, particle.size,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, particle.color + '40');
        gradient.addColorStop(1, particle.color + '00');
        ctx.fillStyle = gradient;
        ctx.fill();
      });
      
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationIdRef.current);
    };
  };

  // Confetti effect
  const createConfetti = () => {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiStyle.width = '100%';
    confettiStyle.height = '100%';
    confettiStyle.pointerEvents = 'none';
    confettiStyle.zIndex = '9999';
    document.body.appendChild(confettiContainer);

    const confettiColors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    
    for (let i = 0; i < 150; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'absolute';
      confetti.style.width = '8px';
      confetti.style.height = '8px';
      confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.top = '-10px';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      confetti.style.opacity = '0';
      
      confettiContainer.appendChild(confetti);
      
      // Animate confetti
      const animation = confetti.animate([
        { 
          transform: `translate(0, 0) rotate(0deg)`,
          opacity: 0 
        },
        { 
          transform: `translate(${(Math.random() - 0.5) * 100}px, 20vh) rotate(${Math.random() * 720}deg)`,
          opacity: 1 
        },
        { 
          transform: `translate(${(Math.random() - 0.5) * 200}px, 100vh) rotate(${Math.random() * 1440}deg)`,
          opacity: 0 
        }
      ], {
        duration: 3000 + Math.random() * 2000,
        easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
      });
      
      animation.onfinish = () => confetti.remove();
    }
    
    // Remove container after animation
    setTimeout(() => confettiContainer.remove(), 5000);
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/alyaan12",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      gradient: "from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/alyaan-qadri-8a0b94254/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      gradient: "from-blue-800 to-blue-900 hover:from-blue-700 hover:to-blue-800"
    }
  ];

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "alyaan.qadri12@gmail.com",
      link: "mailto:alyaan.qadri12@gmail.com",
      gradient: "from-cyan-900/20 to-cyan-800/10"
    },
    {
      icon: "📍",
      title: "Location",
      value: "Islamabad, Pakistan",
      link: null,
      gradient: "from-purple-900/20 to-purple-800/10"
    },
  ];

  const FloatingIcon = ({ icon, delay }) => (
    <div 
      className={`absolute text-2xl opacity-20 animate-float ${delay}`}
      style={{
        left: `${10 + Math.random() * 80}%`,
        top: `${10 + Math.random() * 80}%`,
        animationDelay: `${delay}ms`,
        animationDuration: `${15 + Math.random() * 20}s`
      }}
    >
      {icon}
    </div>
  );

  return (
    <section 
      ref={sectionRef} 
      id="contact" 
      className="py-20 px-6 bg-[#0d0d0d] relative overflow-hidden min-h-screen"
    >
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['⚡', '🔧', '💻', '📱', '🎨', '⚛️', '🔗', '🌐'].map((icon, i) => (
          <FloatingIcon key={i} icon={icon} delay={i * 2000} />
        ))}
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '8s' }}></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gradient-to-l from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse"
           style={{ animationDuration: '10s', animationDelay: '1s' }}></div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: `linear-gradient(to right, #06b6d4 1px, transparent 1px),
                         linear-gradient(to bottom, #06b6d4 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
      }}></div>

      <div className="relative max-w-6xl mx-auto" style={{ zIndex: 10 }}>
        {/* Section Header with Animation */}
        <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className={`inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 rounded-full px-4 py-2 mb-4 backdrop-blur-sm transition-all duration-500 ${isVisible ? 'scale-100' : 'scale-90'}`}>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
            <span className="text-cyan-400 text-sm font-medium tracking-wider">GET IN TOUCH</span>
          </div>
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight transition-all duration-700 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 animate-gradient">Work Together</span>
          </h2>
          <p className={`text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information - Left Side */}
          <div className={`space-y-8 transform transition-all duration-700 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-2xl blur-xl"></div>
              <div className="relative bg-gradient-to-br from-[#111]/80 to-[#0a0a0a]/80 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 hover:border-cyan-400/30 transition-all duration-500">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="text-cyan-400">📬</span>
                  Let's Connect
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  I'm always interested in new opportunities, whether it's a freelance project, 
                  collaboration, or just a friendly chat about technology and development.
                </p>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <div 
                  key={method.title}
                  className={`group relative transform transition-all duration-500 hover:scale-[1.02] ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <a 
                    href={method.link || '#'}
                    className={`relative flex items-center space-x-4 p-6 bg-gradient-to-br ${method.gradient} backdrop-blur-sm border border-gray-800/50 rounded-xl hover:border-cyan-400/30 transition-all duration-300`}
                  >
                    <div className="text-3xl transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg mb-1">{method.title}</h4>
                      {method.link ? (
                        <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300 flex items-center gap-2">
                          <span>{method.value}</span>
                          <svg className="w-4 h-4 transform -rotate-45 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                      ) : (
                        <p className="text-gray-400">{method.value}</p>
                      )}
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className={`transform transition-all duration-500 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h4 className="text-white font-semibold mb-6 text-xl">Connect With Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative p-4 bg-gradient-to-br ${social.gradient} backdrop-blur-sm border border-gray-800/50 rounded-xl text-gray-300 hover:text-white transition-all duration-500 hover:scale-110 hover:border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-400/20 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                    style={{ transitionDelay: `${700 + index * 100}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative text-xl">{social.icon}</span>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 rounded-full"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className={`transform transition-all duration-700 delay-400 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl animate-gradient-x"></div>
              <div className="relative bg-gradient-to-br from-[#111]/80 to-[#0a0a0a]/80 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 hover:border-cyan-400/30 transition-all duration-500">
                <div className="absolute top-4 right-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-150"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300"></div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                  <span className="text-cyan-400">✉️</span>
                  Send me a message
                </h3>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="relative inline-block mb-6">
                      <div className="text-6xl animate-bounce">🎉</div>
                      <div className="absolute inset-0 text-6xl opacity-0 animate-ping">🎉</div>
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h4>
                    <p className="text-gray-400 mb-6">
                      Thank you for reaching out! I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {['name', 'email'].map((field, index) => (
                        <div key={field} className="relative group">
                          <label 
                            htmlFor={field} 
                            className={`block text-gray-400 text-sm font-medium mb-2 transition-all duration-300 ${activeField === field ? 'text-cyan-400' : ''}`}
                          >
                            {field === 'name' ? 'Your Name *' : 'Email Address *'}
                          </label>
                          <div className="relative">
                            <input
                              type={field === 'email' ? 'email' : 'text'}
                              id={field}
                              name={field}
                              value={formData[field]}
                              onChange={handleChange}
                              onFocus={() => setActiveField(field)}
                              onBlur={() => setActiveField(null)}
                              required
                              className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300 focus:shadow-lg focus:shadow-cyan-400/10"
                              placeholder={field === 'name' ? "Enter your name" : "Enter your email"}
                            />
                            <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 transition-transform duration-300 ${activeField === field ? 'scale-x-100' : ''}`}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="relative group">
                      <label 
                        htmlFor="subject" 
                        className={`block text-gray-400 text-sm font-medium mb-2 transition-all duration-300 ${activeField === 'subject' ? 'text-cyan-400' : ''}`}
                      >
                        Subject *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          onFocus={() => setActiveField('subject')}
                          onBlur={() => setActiveField(null)}
                          required
                          className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300 focus:shadow-lg focus:shadow-cyan-400/10"
                          placeholder="What's this about?"
                        />
                        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 transition-transform duration-300 ${activeField === 'subject' ? 'scale-x-100' : ''}`}></div>
                      </div>
                    </div>
                    
                    <div className="relative group">
                      <label 
                        htmlFor="message" 
                        className={`block text-gray-400 text-sm font-medium mb-2 transition-all duration-300 ${activeField === 'message' ? 'text-cyan-400' : ''}`}
                      >
                        Message *
                      </label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={() => setActiveField('message')}
                          onBlur={() => setActiveField(null)}
                          required
                          rows="5"
                          className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300 focus:shadow-lg focus:shadow-cyan-400/10 resize-none"
                          placeholder="Tell me about your project..."
                        ></textarea>
                        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 transition-transform duration-300 ${activeField === 'message' ? 'scale-x-100' : ''}`}></div>
                      </div>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/20 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      <span className="relative flex items-center justify-center gap-3">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <svg className="w-5 h-5 transform rotate-90 group-hover:translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className={`text-center mt-16 pt-8 border-t border-gray-800/50 transform transition-all duration-500 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="text-gray-500 text-sm tracking-wider">
            © 2024 Alyaan. All rights reserved. Crafted with passion and precision.
          </p>
          <div className="mt-4 flex justify-center items-center gap-2">
            <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-150"></div>
            <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-300"></div>
          </div>
        </div>
      </div>

      {/* Add custom animations to global styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </section>
  );
}