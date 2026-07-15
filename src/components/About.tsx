import { Card } from '@/components/ui/card';
import { Code, Database, Globe, Smartphone, Users, Award, BookOpen, Languages } from 'lucide-react';

const About = () => {
  const coreSkills = [
    { category: 'UI/UX Design', skills: ['Wireframing', 'Prototyping', 'User Research', 'Journey Mapping', 'Usability Testing'] },
    { category: 'Design Tools', skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Adobe Creative Suite'] },
    { category: 'Web Development', skills: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'SEO', 'CMS Management'] },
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
    }
  ];

  const education = [
    'Diploma, Information Technology – Kumasi Technical University',
    'Google IT Support Certification',
    'Google Cybersecurity Certification', 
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
              interface design, web development, content creation, IT support, and customer engagement. Founder of PingedPort (software development company), 
              Kayrico Creative Studio (creative design company), and Erkis Prints (fashion company).
            </p>
            <p className="text-lg text-muted-foreground">
              Skilled in blending human-centered design with technical expertise to deliver solutions that enhance usability, 
              strengthen brand identity, and improve customer satisfaction. Adept at wireframing, prototyping, usability testing, 
              and responsive design, with a proven track record of helping businesses grow their online presence and customer loyalty.
            </p>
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
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></span>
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
                <ul className="space-y-2">
                  {job.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="text-muted-foreground flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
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
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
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
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></span>
                  Vice President, AYPA
                </li>
                <li className="text-muted-foreground flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></span>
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