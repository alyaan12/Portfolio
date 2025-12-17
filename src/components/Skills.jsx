import React, { useState, useEffect, useRef } from "react";
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef(null);
  const threeContainerRef = useRef(null);
  const sceneRef = useRef(null);
  const animationIdRef = useRef(null);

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

  // Initialize Three.js scene
  useEffect(() => {
    if (!threeContainerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      threeContainerRef.current.clientWidth / threeContainerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(
      threeContainerRef.current.clientWidth,
      threeContainerRef.current.clientHeight
    );
    renderer.setClearColor(0x000000, 0);
    threeContainerRef.current.appendChild(renderer.domElement);

    // Add subtle controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0x00ffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    // Create floating 3D shapes
    const shapes = [];
    const shapeTypes = ['box', 'sphere', 'torus', 'cone', 'cylinder', 'octahedron'];
    const colors = [0x00ffff, 0x0088ff, 0x00ffaa, 0x0088aa, 0x00aaff];

    // Create multiple 3D shapes
    for (let i = 0; i < 20; i++) {
      let geometry;
      const shapeType = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
      
      switch(shapeType) {
        case 'box':
          geometry = new THREE.BoxGeometry(
            0.5 + Math.random() * 0.5,
            0.5 + Math.random() * 0.5,
            0.5 + Math.random() * 0.5
          );
          break;
        case 'sphere':
          geometry = new THREE.SphereGeometry(0.3 + Math.random() * 0.3, 16, 16);
          break;
        case 'torus':
          geometry = new THREE.TorusGeometry(
            0.3 + Math.random() * 0.2,
            0.1 + Math.random() * 0.1,
            16,
            32
          );
          break;
        case 'cone':
          geometry = new THREE.ConeGeometry(
            0.3 + Math.random() * 0.2,
            0.6 + Math.random() * 0.3,
            16
          );
          break;
        case 'cylinder':
          geometry = new THREE.CylinderGeometry(
            0.2 + Math.random() * 0.2,
            0.2 + Math.random() * 0.2,
            0.6 + Math.random() * 0.4,
            16
          );
          break;
        case 'octahedron':
          geometry = new THREE.OctahedronGeometry(0.4 + Math.random() * 0.2);
          break;
      }

      const material = new THREE.MeshPhongMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        transparent: true,
        opacity: 0.1 + Math.random() * 0.2,
        shininess: 100,
        specular: 0x222222
      });

      const shape = new THREE.Mesh(geometry, material);
      
      // Position randomly in space
      shape.position.x = (Math.random() - 0.5) * 30;
      shape.position.y = (Math.random() - 0.5) * 20;
      shape.position.z = (Math.random() - 0.5) * 20;
      
      // Random rotation
      shape.rotation.x = Math.random() * Math.PI;
      shape.rotation.y = Math.random() * Math.PI;
      
      // Store animation properties
      shape.userData = {
        speed: 0.5 + Math.random() * 0.5,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01
        },
        floatAmplitude: 0.5 + Math.random() * 0.5,
        floatSpeed: 0.5 + Math.random() * 0.5,
        originalY: shape.position.y
      };

      scene.add(shape);
      shapes.push(shape);
    }

    // Animation function
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      
      // Animate shapes
      shapes.forEach(shape => {
        // Floating animation
        shape.position.y = shape.userData.originalY + 
          Math.sin(Date.now() * 0.001 * shape.userData.floatSpeed) * 
          shape.userData.floatAmplitude;
        
        // Rotation animation
        shape.rotation.x += shape.userData.rotationSpeed.x;
        shape.rotation.y += shape.userData.rotationSpeed.y;
        shape.rotation.z += shape.userData.rotationSpeed.z;
        
        // Slow orbit around center
        shape.position.x += Math.sin(Date.now() * 0.0005 * shape.userData.speed) * 0.01;
        shape.position.z += Math.cos(Date.now() * 0.0005 * shape.userData.speed) * 0.01;
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = threeContainerRef.current.clientWidth / threeContainerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        threeContainerRef.current.clientWidth,
        threeContainerRef.current.clientHeight
      );
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (renderer) {
        renderer.dispose();
      }
      if (threeContainerRef.current && renderer.domElement) {
        threeContainerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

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
    const [hover, setHover] = useState(false);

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
        className={`relative group p-4 bg-white/80 dark:bg-gradient-to-br dark:from-[#111]/80 dark:to-[#0a0a0a]/80 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-lg hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/20 transform ${
          isCardVisible 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-6 opacity-0'
        }`}
        style={{ 
          transitionDelay: `${index * 80}ms`,
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* 3D effect border on hover */}
        <div className={`absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 to-cyan-600/0 transition-all duration-300 ${
          hover ? 'opacity-30' : 'opacity-0'
        }`}></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className={`text-xl transform transition-all duration-300 ${
                hover ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
              }`}>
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
          
          {/* 3D-like progress bar */}
          <div className="relative w-full bg-gray-200/50 dark:bg-gray-800/50 rounded-full h-2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-300/20 to-gray-400/20 dark:from-gray-700/20 dark:to-gray-600/20 rounded-full"></div>
            <div 
              className="relative bg-gradient-to-r from-cyan-500 via-cyan-600 to-cyan-700 dark:from-cyan-400 dark:via-cyan-500 dark:to-cyan-600 h-2 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-cyan-400/30 transform origin-left"
              style={{ 
                width: isCardVisible ? `${skill.level}%` : '0%',
                transition: `width 0.8s ease-out ${index * 80 + 200}ms`
              }}
            >
              {/* Progress bar shine effect */}
              <div className="absolute top-0 right-0 w-8 h-2 bg-gradient-to-l from-white/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CategorySection = ({ category, index }) => {
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);
    const [hover, setHover] = useState(false);

    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => {
          setIsHeaderVisible(true);
        }, index * 100);
        return () => clearTimeout(timer);
      }
    }, [isVisible, index]);

    return (
      <div 
        className="relative mb-12"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className={`relative flex items-center space-x-3 mb-6 transform transition-all duration-500 ${
          isHeaderVisible ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
        }`}>
          <div className={`relative z-10 text-xl transition-transform duration-300 ${
            hover ? 'scale-110' : 'scale-100'
          }`}>
            {category.icon}
            <div className={`absolute -inset-2 bg-cyan-600/10 dark:bg-cyan-400/10 rounded-full blur transition-opacity duration-300 ${
              hover ? 'opacity-100' : 'opacity-0'
            }`}></div>
          </div>
          <h3 className="relative z-10 text-xl font-bold text-gray-900 dark:text-white">
            {category.category}
          </h3>
          <div className={`flex-1 h-0.5 bg-gradient-to-r from-cyan-600 via-cyan-500 to-transparent dark:from-cyan-400 dark:via-cyan-300 transform origin-left transition-all duration-700 ${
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
    const [hoverIndex, setHoverIndex] = useState(null);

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
        {[
          { icon: "🌐", title: "Frontend", desc: "React, Responsive Design" },
          { icon: "📱", title: "Mobile", desc: "Flutter & Dart" },
          { icon: "🔥", title: "Backend", desc: "Firebase & APIs" }
        ].map((item, index) => (
          <div
            key={index}
            className={`relative text-center p-4 bg-white/80 dark:bg-gradient-to-br dark:from-[#111]/80 dark:to-[#0a0a0a]/80 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
              hoverIndex === index 
                ? 'border-cyan-400/50 shadow-cyan-400/10' 
                : 'hover:border-cyan-400/30'
            }`}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            {/* 3D hover effect */}
            <div className={`absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500/0 via-transparent to-cyan-600/0 transition-all duration-500 ${
              hoverIndex === index ? 'opacity-20' : 'opacity-0'
            }`}></div>
            
            <div className="relative z-10">
              <div className={`text-2xl mb-2 transition-transform duration-300 ${
                hoverIndex === index ? 'scale-110' : 'scale-100'
              }`}>
                {item.icon}
              </div>
              <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-1">
                {item.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-xs">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="skills" className="relative py-16 px-6 bg-gray-50 dark:bg-[#0d0d0d] overflow-hidden">
      {/* Three.js Container */}
      <div 
        ref={threeContainerRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/10 to-gray-50/20 dark:from-transparent dark:via-[#0d0d0d]/30 dark:to-[#0d0d0d]/50" style={{ zIndex: 1 }}></div>
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-50 dark:from-[#0d0d0d] to-transparent" style={{ zIndex: 1 }}></div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 dark:from-[#0d0d0d] to-transparent" style={{ zIndex: 1 }}></div>
      
      <div className="relative max-w-6xl mx-auto" style={{ zIndex: 2 }}>
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className={`relative inline-flex items-center space-x-2 bg-cyan-600/10 dark:bg-cyan-400/10 border border-cyan-600/30 dark:border-cyan-400/30 rounded-full px-4 py-2 mb-4 transform transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            {/* 3D floating dots */}
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-bounce"></div>
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-ping"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-ping delay-150"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-ping delay-300"></div>
            </div>
            <span className="text-cyan-600 dark:text-cyan-400 text-sm font-medium">
              Technical Stack
            </span>
          </div>
          <h2 className={`relative text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 transform transition-all duration-500 delay-100 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Skills & <span className="text-cyan-600 dark:text-cyan-400">Tech</span>
            {/* 3D text shadow effect */}
            <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-cyan-600/30 to-blue-600/30 dark:from-cyan-400/30 dark:to-purple-400/30 blur-sm"></span>
          </h2>
          <p className={`relative text-gray-600 dark:text-gray-400 text-sm max-w-xl mx-auto transform transition-all duration-500 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            Full-stack expertise in modern web, mobile, and backend technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-10">
          {skillCategories.map((category, index) => (
            <CategorySection 
              key={category.category} 
              category={category} 
              index={index}
            />
          ))}
        </div>

        {/* Summary */}
        <CompactSummary />

        {/* Additional Info */}
        <div className={`relative mt-10 text-center transform transition-all duration-700 delay-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="relative inline-flex items-center justify-center gap-4 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 dark:from-cyan-400/10 dark:to-purple-400/10 border border-cyan-600/20 dark:border-cyan-400/20 rounded-xl p-4 max-w-md mx-auto backdrop-blur-sm">
            {/* 3D floating orb */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-600/30"></div>
            
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse delay-150"></div>
              <div className="w-1.5 h-1.5 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse delay-300"></div>
            </div>
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm">
              Exploring Advanced Firebase
            </span>
            
            {/* Connection lines */}
            <div className="absolute -bottom-2 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-cyan-600/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}