import React, { useState } from "react";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      title: "Bhit Shah Culture Center",
      desc: "The Bhitshah Culture website a beautifully crafted digital showcase celebrating the rich heritage, music, art, and traditions of Bhitshah. It highlights cultural history, sacred landmarks, folk music, traditional crafts, festivals, and the deep spiritual significance of the region. Designed to be visually engaging and informative, the website serves as an online gateway for visitors to explore Bhitshah's cultural identity and timeless Sufi legacy.",
      images: [
        "/projects/202.png",
        "/projects/Home.png", 
        "/projects/Visit.png"
      ],
      tech: ["React.js", "JavaScript", "Tailwind CSS", "Chart.js"],
      category: "Frontend",
      liveLink: "#",
      githubLink: "#",
      featured: true
    },
    {
      title: "Wild Wings Website",
      desc: "Modern, responsive restaurant website with interactive menu, online reservation system, gallery, and seamless user experience across all devices.",
      images: [
        "/projects/wild.png",
        "/projects/Wild2.png",
        "/projects/Wild3.png",
        "/projects/Wild4.png",
        "/projects/Wild5.png",
      ],
      tech: ["React", "CSS3", "JavaScript", "Figma"],
      category: "Full-Stack",
      liveLink: "#",
      githubLink: "#",
      featured: false
    },
    {
      title: "Vape Store E-Commerce",
      desc: "Full-featured e-commerce platform with user authentication, product catalog, shopping cart, secure checkout, and admin dashboard.",
      images: [
        "/projects/vape5.png",
        "/projects/vape1.png",
        "/projects/vape2.png",
        "/projects/vape3.png",
        "/projects/vape4.png",
      ],
      tech: ["React", "Firebase", "Woo Commerce", "Tailwind CSS"],
      category: "Full-Stack",
      liveLink: "#",
      githubLink: "#",
      featured: true
    },
    {
      title: "Qanoon Ai",
      desc: "Qanoon AI is an intelligent legal assistant designed to simplify complex laws and make legal guidance accessible for everyone. It helps users understand legal documents, ask law-related questions, generate drafts, and get quick, reliable information. Perfect for students, lawyers, and everyday people who want fast, accurate legal support.",
      images: [
        "/projects/qanoon ai 1.png",
        "/projects/qanoon ai 2.png",
        "/projects/qanoon ai 3.png",
        "/projects/qanoon ai 6.png",
        "/projects/qanoon ai.png",

      ],
      tech: ["Flutter", "Dart", "Firebase", "Bloc"],
      category: "Mobile",
      liveLink: "#",
      githubLink: "#",
      featured: false
    },
    {
      title: "Shop Flow",
      desc: "ShopFlow is a fast, intuitive Point of Sale system designed to simplify day-to-day sales operations. From quick checkout and inventory tracking to customer management and real-time reporting, ShopFlow helps businesses run smoothly and efficiently. Built for retail and modern stores, it offers a clean interface and seamless workflow so you can focus on growing your business—not managing it.",
      images: [
        "/projects/shop8.png",
        "/projects/shop2.png",
        "/projects/shop3.png",
        "/projects/shop4.png",
        
      ],
      tech: ["React", "Tailwind CSS", "Firebase", "JavaScript"],
      category: "Full-Stack",
      liveLink: "#",
      githubLink: "#",
      featured: false
    },
    {
      title: "9 Months",
      desc: "9 Months is a gentle, informative, and supportive app created for expecting mothers. From weekly baby growth updates to personalized health tips, reminders, and emotional support, the app guides women through their entire pregnancy journey. With trusted information, easy tracking tools, and a comforting design, 9 Months helps moms-to-be stay informed, confident, and connected throughout this beautiful nine-month experience.",
      images: [
        "/projects/9 months 6.png",
        "/projects/9 months 1.png",
        "/projects/9 months 2.png",
        "/projects/9 months 3.png",
        "/projects/9 months 4.png",
        "/projects/9 months 5.png",
        
      ],
      tech: ["Flutter", "Dart", "Riverpod", "Provider"],
      category: "Mobile",
      liveLink: "#",
      githubLink: "#",
      featured: false
    }
  ];

  const categories = ["All", "Full-Stack", "Frontend", "Mobile"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'unset'; // Re-enable scrolling
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        (prev + 1) % selectedProject.images.length
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        (prev - 1 + selectedProject.images.length) % selectedProject.images.length
      );
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedProject) return;
      
      if (e.key === 'Escape') {
        closeProjectModal();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const ProjectCard = ({ project, index }) => {
    return (
      <div 
        className="group bg-white dark:bg-gradient-to-br dark:from-[#111] dark:to-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/10 cursor-pointer shadow-sm dark:shadow-none"
        style={{ animationDelay: `${index * 200}ms` }}
        onClick={() => openProjectModal(project)}
      >
        {/* Project Image */}
        <div className="relative overflow-hidden h-48">
          <img 
            src={project.images[0]} 
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Fallback placeholder */}
          <div className="w-full h-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 dark:from-cyan-400/20 dark:to-purple-400/20 flex items-center justify-center">
            <div className="text-4xl opacity-30">
              {project.category === "Mobile" ? "📱" : "💻"}
            </div>
          </div>
          
          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 left-4 bg-cyan-600 dark:bg-cyan-400 text-white dark:text-black px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </div>
          )}
          
          {/* Image Count Badge */}
          {project.images.length > 1 && (
            <div className="absolute top-4 right-4 bg-black/70 dark:bg-black/70 text-white dark:text-white px-2 py-1 rounded-full text-xs">
              {project.images.length} images
            </div>
          )}
          
          {/* Click Hint Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="text-white text-center">
              <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m0 0l3-3m-3 3L7 13" />
              </svg>
              <span className="text-sm font-medium">Click to view gallery</span>
            </div>
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>
            <span className="text-cyan-600 dark:text-cyan-400 text-sm font-medium bg-cyan-600/10 dark:bg-cyan-400/10 px-2 py-1 rounded">
              {project.category}
            </span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
            {project.desc}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span 
                key={tech}
                className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-cyan-600 dark:text-cyan-300 text-xs rounded-md border border-gray-300 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <section id="projects" className="py-20 px-6 bg-gray-50 dark:bg-[#0a0a0a] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-cyan-400/10 dark:bg-cyan-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-400/5 dark:bg-purple-400/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-cyan-600/10 dark:bg-cyan-400/10 border border-cyan-600/30 dark:border-cyan-400/30 rounded-full px-4 py-2 mb-4">
              <span className="text-cyan-600 dark:text-cyan-400 text-sm font-medium">My Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="text-cyan-600 dark:text-cyan-400">Projects</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Click on any project to view the image gallery and learn more about my work
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full border transition-all duration-300 font-medium ${
                  activeFilter === category
                    ? "bg-cyan-600 dark:bg-cyan-400 border-cyan-600 dark:border-cyan-400 text-white dark:text-black"
                    : "border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-cyan-600 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.title} 
                project={project} 
                index={index}
              />
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-gray-600 dark:text-gray-400 mb-6">Interested in seeing more of my work?</p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 px-8 py-3 border-2 border-cyan-600 dark:border-cyan-400 text-cyan-600 dark:text-cyan-400 font-semibold rounded-lg hover:bg-cyan-600 dark:hover:bg-cyan-400 hover:text-white dark:hover:text-black transition-all duration-300 hover:scale-105"
            >
              <span>Let's Build Something Amazing</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Project Modal/Slideshow */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/90 dark:bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-[90vh] w-full bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-cyan-400/20 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedProject.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedProject.desc}</p>
              </div>
              <button
                onClick={closeProjectModal}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image Slideshow */}
            <div className="relative flex-1 p-8">
              <div className="relative h-96 md:h-[500px] flex items-center justify-center">
                <img 
                  src={selectedProject.images[currentImageIndex]} 
                  alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                
                {/* Navigation Arrows */}
                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Image Indicators */}
              {selectedProject.images.length > 1 && (
                <div className="flex justify-center mt-6 space-x-2">
                  {selectedProject.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-cyan-600 dark:bg-cyan-400 scale-125' 
                          : 'bg-gray-400 dark:bg-gray-600 hover:bg-gray-600 dark:hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Image Counter */}
              <div className="text-center mt-4 text-gray-600 dark:text-gray-400">
                Image {currentImageIndex + 1} of {selectedProject.images.length}
              </div>
            </div>

            {/* Footer with Tech Stack */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-800">
              <div className="flex flex-wrap gap-2 justify-center">
                {selectedProject.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 bg-cyan-600/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-300 text-sm rounded-md border border-cyan-600/20 dark:border-cyan-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </>
  );
}