import { Card } from '@/components/ui/card';
import { Code, Database, Globe, Smartphone, Users, Award, BookOpen, Languages, ExternalLink } from 'lucide-react';
import ResumeDownloadButton from './ResumeDownloadButton';
import dannyCookeryPreview from '@/assets/danny-cookery-ui.png.asset.json';

const About = () => {
  const coreSkills = [
    { category: 'UI/UX Design', skills: ['Wireframing', 'Prototyping', 'User Research', 'Journey Mapping', 'Usability Testing'] },
    { category: 'Design Tools', skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Adobe Creative Suite'] },
    { category: 'Web Development', skills: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'SEO', 'CMS Management'] },
    { category: 'Cloud & Automation', skills: ['AWS Hosting', 'Cloud Deployment', 'Microsoft Power Automate', 'Workflow Automation', 'Monitoring & Backups'] },
    { category: 'Marketing & Engagement', skills: ['Social Media Strategy', 'Brand Storytelling', 'CRM Familiarity', 'Google Ads'] },
    { category: 'Operating Systems & Mobile', skills: ['Windows', 'macOS', 'iOS', 'Android', 'System Administration'] },
    { category: 'IT Support & Networking', skills: ['Networking', 'Helpdesk Ticketing', 'Remote Access Software', 'Hardware Configuration', 'IT Service Desk', 'CompTIA A+'] },
    { category: 'Management & Infrastructure', skills: ['Technical Documentation', 'User Administration', 'Project Management', 'Risk Assessment', 'IT Compliance', 'POS Systems', 'Strategy Development'] },
    { category: 'Soft Skills', skills: ['Client Communication', 'Critical Thinking', 'Leadership', 'Analytical Problem-Solving'] }
  ];

  const experience = [
    {
      title: 'Founder & CEO',
      company: 'PingedPort',
      location: 'Ghana',
      period: '2023 – Present',
      type: 'Founder',
      achievements: [
        'Founded and leading a software development company specializing in web and mobile applications',
        'Built a team of developers and designers to deliver scalable digital solutions',
        'Established partnerships with local and international clients for custom software development'
      ]
    },
    {
      title: 'Founder & Creative Director',
      company: 'Kayrico Creative Studio',
      location: 'Ghana',
      period: '2022 – Present',
      type: 'Founder',
      achievements: [
        'Founded creative design company focusing on brand identity and digital marketing',
        'Created visual campaigns that boosted client engagement by 30%',
        'Delivered comprehensive design solutions for SMEs and organizations'
      ]
    },
    {
      title: 'Founder',
      company: 'Erkis Prints',
      location: 'Ghana',
      period: '2021 – Present',
      type: 'Founder',
      achievements: [
        'Founded fashion company specializing in custom prints and apparel design',
        'Developed unique design concepts that blend traditional and modern aesthetics',
        'Built customer base through innovative marketing and quality products'
      ]
    },
    {
      title: 'Team Lead (Internship)',
      company: 'Fundbridge Africa',
      location: 'Remote',
      period: '2024',
      type: 'Internship',
      achievements: [
        'Led a cross-functional team in developing an accountability app designed to promote transparency and responsibility',
        'Architected and built a companion web extension to extend app functionality across browser environments',
        'Coordinated sprint planning, task delegation, and code reviews to ensure timely delivery of features',
        'Collaborated with stakeholders to define product requirements and iterate on user feedback'
      ]
    },
    {
      title: 'UI/UX Designer — Danny Cookery (WordPress UI)',
      company: 'Kayrico Creative Studio',
      location: 'Remote',
      period: '2025',
      type: 'Design Project',
      preview: dannyCookeryPreview.url,
      links: [
        {
          label: 'Figma Design File',
          url: 'https://www.figma.com/design/xyj2xxJqdrX4fFx6dG2W8W/Danny-Cookery-Wordpress-UI?node-id=0-1&t=1Qx9X89jnicWTh9o-1'
        },
        {
          label: 'Project Overview',
          url: 'https://www.figma.com/design/xyj2xxJqdrX4fFx6dG2W8W/Danny-Cookery-Wordpress-UI'
        }
      ],
      achievements: [
        'Designed a complete WordPress UI kit for a food and cookery brand covering landing page, article, shop, product detail and about pages',
        'Built a reusable design system with consistent typography, buttons, cards and navigation components across all page templates',
        'Created an editorial, image-led layout optimised for recipe content, product merchandising and conversion',
        'Delivered developer-ready specs in Figma for direct handoff to WordPress theme implementation'
      ]
    },
    {
      title: 'Freelance Cloud & Automation Specialist',
      company: 'Freelance',
      location: 'Remote',
      period: '2023 – Present',
      type: 'Freelance',
      achievements: [
        'Gained hands-on freelance experience deploying and managing applications on AWS hosting infrastructure',
        'Built and maintained cloud-hosted websites and web services with a focus on reliability, performance, and cost efficiency',
        'Implemented automation workflows using Microsoft Power Automate on AWS-hosted environments to streamline business processes',
        'Configured monitoring, backups, and security best practices for cloud-hosted client projects'
      ]
    },
    {
      title: 'Head of Software Development & UI/UX Designer',
      company: 'Joesik Solutions Limited',
      location: 'Accra',
      period: '2022 – Present',
      type: 'Freelance',
      achievements: [
        'Designed user-centered web and mobile interfaces improving customer onboarding flow by 25%',
        'Created wireframes and prototypes for a school management software project',
        'Conducted usability testing and feedback analysis to optimize design features',
        'Gained hands-on experience in CCTV installation & system management'
      ]
    },
    {
      title: 'Senior IT Manager',
      company: 'Elhanan Company Limited',
      location: 'Kumasi',
      period: '2021 – 2022',
      type: 'Contract',
      achievements: [
        'Led development of POS systems and business websites, ensuring seamless operations',
        'Oversaw software and IT infrastructure management, improving uptime by 30%',
        'Collaborated with stakeholders to align IT solutions with user and business needs'
      ]
    },
    {
      title: 'Web Designer & Developer',
      company: 'Various Clients (KNUST, Goergido Institute, SMEs)',
      location: 'Remote',
      period: '2021 – Present',
      type: 'Freelance',
      achievements: [
        'Designed and launched responsive websites tailored to client brand identities',
        'Enhanced online visibility through SEO and performance optimization',
        'Integrated UI/UX principles into web projects for better navigation and engagement'
      ]
    },
    {
      title: 'Social Media Manager',
      company: 'Freelance',
      location: 'Kumasi',
      period: 'January 2023 – Present',
      type: 'Freelance',
      achievements: [
        'Manage and optimize social media accounts and digital communication channels for a diverse portfolio of clients',
        'Increased audience engagement by 25% through analytics-driven content strategies and data-led troubleshooting',
        'Troubleshoot platform integration issues and manage technical synchronization across iOS and Android apps',
        'Resolve user access challenges and provide first-line technical support for social media management tools'
      ]
    },
    {
      title: 'IT Support Specialist',
      company: 'Kwame Nkrumah University of Science and Technology (KNUST)',
      location: 'Kumasi',
      period: 'January 2020 – Present',
      type: 'Contract',
      achievements: [
        'Troubleshoot hardware, software, and networking issues, resolving over 20 helpdesk tickets daily',
        'Resolve system operation challenges and website-related issues across Windows and macOS environments',
        'Configure and diagnose network settings for faculty and students, ensuring high-speed connectivity and security',
        'Perform hardware configuration and software updates on university workstations and mobile devices (iOS/Android)'
      ]
    },
    {
      title: 'Web Developer',
      company: 'Freelance',
      location: 'Kumasi',
      period: 'January 2019 – Present',
      type: 'Freelance',
      achievements: [
        'Develop and deploy responsive websites for academic and private firms, optimizing for cross-platform performance',
        'Manage technical deployments and performance optimization, improving page load speeds by 30%',
        'Resolve backend server issues and maintain technical documentation for all client web assets',
        'Diagnose UI/UX challenges to ensure seamless user experiences across mobile and desktop browsers'
      ]
    },
    {
      title: 'Graphics Designer',
      company: 'Freelance (D5 Innovate, Mehra Multimedia)',
      location: 'Kumasi',
      period: 'January 2018 – Present',
      type: 'Freelance',
      achievements: [
        'Deliver branding and visual design solutions, specializing in logo design and digital brand identity',
        'Manage marketing visuals and creative assets using the Adobe Suite',
        'Configure digital assets for multi-platform marketing campaigns across social and web interfaces',
        'Troubleshoot file format and rendering issues for print and digital media to ensure high-quality production'
      ]
    },
    {
      title: 'Content Writer',
      company: 'GHnewsfile & Others',
      location: 'Kumasi',
      period: 'January 2017 – Present',
      type: 'Freelance',
      achievements: [
        'Create engaging technical content and digital content strategies for major media platforms',
        'Manage content workflows and cover global trends in technology and digital news',
        'Produce technical documentation and user guides for digital platform features and tools',
        'Resolve content publishing errors and optimize SEO strategies for increased visibility'
      ]
    }
  ];

  const education = [
    'Bachelor of Science (BSc) in Computer Science (In Progress)',
    'Diploma in Information Technology Support – Alison',
    'Diploma in Information Technology – Kumasi Technical University',
    'Google IT Support Professional Certificate – Google (June 2023)',
    'Google Cybersecurity Certification – Google (August 2023)',
    'CompTIA A+ – CompTIA (January 2023)',
    'AWS for Beginners – Great Learning Academy (December 2022)',
    'Google Digital Marketing & Ads Certification',
    'SoloLearn HTML Certification',
    'Additional UX/UI Design Training (Self-Paced, Figma/Adobe XD Projects)'
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="max-w-4xl mx-auto">
          <p className="text-xl text-muted-foreground mb-6">
              Creative UI/UX Designer, Web Developer, and IT Specialist with 6+ years of diverse experience spanning user
              interface design, web development, content creation, IT support, cloud hosting, and customer engagement. Founder of PingedPort (software development company), 
              Kayrico Creative Studio (creative design company), and Erkis Prints (fashion company).
            </p>
            <p className="text-lg text-muted-foreground">
              Skilled in blending human-centered design with technical expertise to deliver solutions that enhance usability, 
              strengthen brand identity, and improve customer satisfaction. Adept at wireframing, prototyping, usability testing, 
              responsive design, AWS hosting, and Power Automate automation, with a proven track record of helping businesses grow their online presence and customer loyalty.
            </p>
            <div className="mt-8">
              <ResumeDownloadButton size="lg" />
            </div>
          </div>
        </div>

        {/* Core Skills */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">Core Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreSkills.map((skillGroup, index) => (
              <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-secondary">
                <h4 className="text-xl font-bold text-primary mb-4">{skillGroup.category}</h4>
                <ul className="space-y-2">
                  {skillGroup.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-muted-foreground flex items-center">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0 skill-bullet"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">Professional Experience</h3>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-primary">{job.title}</h4>
                    <p className="text-lg font-medium">{job.company} – {job.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground">{job.period}</p>
                    <span className="inline-block px-3 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20">
                      {job.type}
                    </span>
                  </div>
                </div>
                {'preview' in job && job.preview && (
                  <a
                    href={'links' in job && job.links ? job.links[0].url : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-4 rounded-lg overflow-hidden border border-border/50 print:hidden"
                  >
                    <img
                      src={job.preview}
                      alt={`${job.title} Figma design preview`}
                      loading="lazy"
                      className="w-full object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  </a>
                )}
                <ul className="space-y-2">
                  {job.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="text-muted-foreground flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0 skill-bullet"></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
                {'links' in job && job.links && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    {job.links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-primary border border-primary/30 rounded-full hover:bg-primary/10 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 print:hidden" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Education & Additional Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center mb-6">
              <BookOpen className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Education & Certifications</h3>
            </div>
            <ul className="space-y-3">
              {education.map((edu, index) => (
                <li key={index} className="text-muted-foreground flex items-start">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0 skill-bullet"></span>
                  {edu}
                </li>
              ))}
            </ul>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center mb-6">
                <Users className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold">Leadership Roles</h3>
              </div>
              <ul className="space-y-2">
                <li className="text-muted-foreground flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0 skill-bullet"></span>
                  Vice President, AYPA
                </li>
                <li className="text-muted-foreground flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0 skill-bullet"></span>
                  Vice President, NUAS
                </li>
              </ul>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
              <div className="flex items-center mb-6">
                <Languages className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold">Languages</h3>
              </div>
              <p className="text-muted-foreground">English (Fluent)</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;