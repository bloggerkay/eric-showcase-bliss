import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: 'ElhananCOML',
      description: 'A comprehensive web application deployed on Vercel with modern architecture and responsive design. Features include user authentication, real-time updates, and optimized performance.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      liveUrl: 'https://elhanancoml.vercel.app',
      githubUrl: 'https://github.com/EricKirikou/elhanancoml'
    },
    {
      title: 'Production Dashboard',
      description: 'Advanced analytics dashboard with real-time monitoring, deployment tracking, and performance metrics. Built with modern React patterns and beautiful data visualizations.',
      technologies: ['React', 'Next.js', 'Chart.js', 'PostgreSQL'],
      liveUrl: 'https://elhanancoml-lqpd6pnq2-eric-owiredu-akumia-larteys-projects.vercel.app',
      githubUrl: 'https://github.com/EricKirikou'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Optimized for performance and scalability.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Stripe API'],
      githubUrl: 'https://github.com/EricKirikou'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and intuitive drag-and-drop interface.',
      technologies: ['React', 'Socket.io', 'Firebase', 'Material-UI'],
      githubUrl: 'https://github.com/EricKirikou'
    },
    {
      title: 'Weather Dashboard',
      description: 'Modern weather application with location-based forecasts, interactive maps, and detailed weather analytics. Features beautiful animations and responsive design.',
      technologies: ['Vue.js', 'OpenWeather API', 'CSS3', 'PWA'],
      githubUrl: 'https://github.com/EricKirikou'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing projects and skills with smooth animations, responsive design, and optimized performance. Built with modern development practices.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://eric-lartey.dev',
      githubUrl: 'https://github.com/EricKirikou'
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development, 
            modern design patterns, and problem-solving.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
            />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Want to see more of my work?
          </p>
          <a
            href="https://github.com/EricKirikou"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white rounded-lg hover:shadow-glow-primary transition-all duration-300 transform hover:scale-105"
          >
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;