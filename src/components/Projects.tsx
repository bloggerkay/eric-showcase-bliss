import ProjectCard from './ProjectCard';
import dannyCookeryPreview from '@/assets/danny-cookery-ui.png.asset.json';

const Projects = () => {
  const projects = [
    {
      title: 'Danny Cookery — WordPress UI',
      description: 'Complete WordPress UI design system for a food brand: landing page, article/blog, shop, product detail and about pages with a clean editorial layout and consistent components.',
      technologies: ['Figma', 'UI/UX Design', 'WordPress', 'Design System'],
      liveUrl: 'https://www.figma.com/design/xyj2xxJqdrX4fFx6dG2W8W/Danny-Cookery-Wordpress-UI?node-id=0-1&t=1Qx9X89jnicWTh9o-1',
      image: dannyCookeryPreview.url
    },
    {
      title: 'Instant LoanFlow',
      description: 'Advanced loan management system with automated workflows, real-time processing, and comprehensive analytics. Built with modern TypeScript architecture for financial institutions.',
      technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
      githubUrl: 'https://github.com/EricKirikou/instant-loanflow'
    },
    {
      title: 'Presence-Aware Checkin System',
      description: 'Smart attendance tracking system with real-time presence detection, automated check-ins, and comprehensive reporting dashboard for organizations.',
      technologies: ['TypeScript', 'React', 'Socket.io', 'MongoDB'],
      githubUrl: 'https://github.com/EricKirikou/presence-aware-checkin-system'
    },
    {
      title: 'Flick Admin Viewer',
      description: 'Powerful admin dashboard with advanced data visualization, user management, and real-time monitoring capabilities for content management systems.',
      technologies: ['TypeScript', 'React', 'Chart.js', 'Express'],
      githubUrl: 'https://github.com/EricKirikou/flick-admin-viewer'
    },
    {
      title: 'Attendance API',
      description: 'RESTful API service for attendance management with automated tracking, reporting features, and integration capabilities for various platforms.',
      technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
      githubUrl: 'https://github.com/EricKirikou/attendane-api'
    },
    {
      title: 'HeartSync',
      description: 'Healthcare monitoring application with real-time vital sign tracking, patient management, and medical data analytics for healthcare providers.',
      technologies: ['TypeScript', 'React', 'WebRTC', 'Firebase'],
      githubUrl: 'https://github.com/EricKirikou/heartsync'
    },
    {
      title: 'Flawless by Ina',
      description: 'Beautiful e-commerce platform for beauty and wellness products with modern design, payment integration, and inventory management.',
      technologies: ['TypeScript', 'Next.js', 'Stripe', 'Supabase'],
      githubUrl: 'https://github.com/EricKirikou/flawlessbyina'
    },
    {
      title: 'Owner Empire Hub',
      description: 'Comprehensive property management platform with tenant tracking, maintenance scheduling, and financial reporting for real estate professionals.',
      technologies: ['TypeScript', 'React', 'PostgreSQL', 'AWS'],
      githubUrl: 'https://github.com/EricKirikou/owner-empire-hub'
    },
    {
      title: 'School Management System',
      description: 'Complete school administration platform with student information management, grade tracking, and parent communication features.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      githubUrl: 'https://github.com/EricKirikou/sm'
    },
    {
      title: 'iPad Unlock Beacon',
      description: 'Innovative proximity-based device unlock system using Bluetooth beacons for seamless and secure device access in educational environments.',
      technologies: ['TypeScript', 'React Native', 'Bluetooth', 'iOS'],
      githubUrl: 'https://github.com/EricKirikou/ipad-unlock-beacon'
    },
    {
      title: 'School Flow Dynamo UI',
      description: 'Dynamic user interface for educational workflow management with intuitive design patterns and real-time collaboration features.',
      technologies: ['TypeScript', 'React', 'Redux', 'Material-UI'],
      githubUrl: 'https://github.com/EricKirikou/school-flow-dynamo-ui'
    },
    {
      title: 'SMS Service Platform',
      description: 'Robust SMS messaging service with bulk messaging capabilities, delivery tracking, and API integration for businesses.',
      technologies: ['JavaScript', 'Node.js', 'Twilio API', 'MongoDB'],
      githubUrl: 'https://github.com/EricKirikou/sms'
    },
    {
      title: 'ElhananCOML',
      description: 'A comprehensive web application deployed on Vercel with modern architecture and responsive design. Features include user authentication, real-time updates, and optimized performance.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      liveUrl: 'https://elhanancoml.vercel.app',
      githubUrl: 'https://github.com/EricKirikou/elhanancoml'
    },
    {
      title: 'PGChem',
      description: 'Chemical database and analysis platform with molecular visualization, compound search, and educational resources for chemistry students and professionals.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
      githubUrl: 'https://github.com/EricKirikou/pgchem'
    },
    {
      title: 'PharmageE',
      description: 'Pharmacy management system with inventory tracking, prescription management, and customer relationship features for modern pharmacies.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      githubUrl: 'https://github.com/EricKirikou/pharmagee'
    },
    {
      title: 'Heavens Collection',
      description: 'Elegant e-commerce platform for luxury items with sophisticated design, payment processing, and customer management features.',
      technologies: ['JavaScript', 'React', 'Stripe', 'Firebase'],
      githubUrl: 'https://github.com/EricKirikou/heavenscollection'
    },
    {
      title: 'My Portfolio',
      description: 'Personal portfolio website showcasing development projects and skills with interactive design and responsive layout.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
      githubUrl: 'https://github.com/EricKirikou/myportfolio'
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
              image={project.image}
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