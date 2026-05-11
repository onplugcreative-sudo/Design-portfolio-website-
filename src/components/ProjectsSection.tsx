import { useInViewAnimation } from '../hooks/useInViewAnimation';

const projects = [
  {
    name: "evr",
    description: "From idea to millions raised for a web3 AI product",
    image: "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif"
  },
  {
    name: "Automation Machines",
    description: "Streamlining industrial automation processes",
    image: "https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif"
  },
  {
    name: "xPortfolio",
    description: "Modern portfolio management platform",
    image: "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif"
  }
];

export function ProjectsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-24 flex flex-col gap-32 md:gap-48">
      {projects.map((project, index) => (
        <div key={index}>
          <ProjectItem project={project} />
        </div>
      ))}
    </section>
  );
}

interface ProjectItemProps {
  project: {
    name: string;
    description: string;
    image: string;
  };
}

function ProjectItem({ project }: ProjectItemProps) {
  const { ref, isInView } = useInViewAnimation();

  return (
    <div ref={ref} className="group cursor-pointer">
      <div 
        className={`ml-20 md:ml-48 mb-12 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.1s' }}
      >
        <h3 className="text-3xl md:text-5xl font-semibold text-[#051A24] mb-3 font-serif italic">
          {project.name}
        </h3>
        <p className="text-sm md:text-base text-[#051A24]/70">
          {project.description}
        </p>
      </div>
      <div 
        className={`overflow-hidden rounded-2xl shadow-lg transition-transform duration-700 group-hover:scale-[1.01] ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.2s' }}
      >
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-auto min-h-[300px] md:min-h-[600px] object-cover"
        />
      </div>
    </div>
  );
}
