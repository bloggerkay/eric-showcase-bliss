import { Card } from '@/components/ui/card';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: Globe,
      title: 'Frontend Development',
      description: 'Modern React, TypeScript, and responsive design',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js']
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Scalable APIs and database architecture',
      technologies: ['Node.js', 'PostgreSQL', 'MongoDB', 'Express']
    },
    {
      icon: Code,
      title: 'Full-Stack Solutions',
      description: 'End-to-end application development',
      technologies: ['REST APIs', 'GraphQL', 'Docker', 'AWS']
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Cross-platform mobile applications',
      technologies: ['React Native', 'Flutter', 'iOS', 'Android']
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate full-stack developer with expertise in modern web technologies. 
            I love creating efficient, scalable solutions that solve real-world problems and 
            deliver exceptional user experiences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-secondary group"
            >
              <div className="mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:shadow-glow-primary transition-all duration-300">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {skill.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {skill.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 text-xs bg-primary/10 text-primary rounded border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              With years of experience in software development, I've worked on projects ranging from 
              small business websites to enterprise-level applications. I'm constantly learning new 
              technologies and staying up-to-date with industry best practices. My goal is to write 
              clean, maintainable code that stands the test of time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;