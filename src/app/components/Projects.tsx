import { useState } from "react";
import { ExternalLink, ArrowUpRight, ChevronDown } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { AspectRatio } from "./ui/aspect-ratio";
import { getProjects, sortProjects } from '@/app/data/projects';
import { PhoneFrame } from './PhoneFrame';
import { BrowserFrame } from './BrowserFrame';

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Get all projects, sorted by order with pinned items first
  const projects = sortProjects(getProjects());

  return (
    <section className="pt-8 pb-8 md:py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Playground</h2>
          <p className="text-muted-foreground">
            A selection of products and tools I've built.
          </p>
        </div>
        <a 
          href="https://github.com/0xcasio" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium hover:underline inline-flex items-center gap-1"
        >
          View all on GitHub <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Desktop View - Grid Cards */}
      <div className="hidden md:grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="group relative overflow-hidden border bg-card hover:shadow-lg transition-all duration-300 rounded-xl flex flex-col"
          >
            <div className={`w-full overflow-hidden ${project.bgColor}`}>
              <AspectRatio ratio={16 / 10}>
                <div className="w-full h-full p-6 flex items-center justify-center">
                  {project.deviceFrame === 'iphone' ? (
                    <PhoneFrame className="group-hover:scale-105 transition-transform duration-500">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </PhoneFrame>
                  ) : project.deviceFrame === 'browser' ? (
                    <BrowserFrame className="group-hover:scale-105 transition-transform duration-500">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </BrowserFrame>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-xl"
                    />
                  )}
                </div>
              </AspectRatio>
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="text-muted-foreground leading-relaxed text-sm whitespace-pre-line">
                  {project.description}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <Badge 
                      key={i} 
                      variant="secondary"
                      className="font-normal text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium hover:text-primary transition-colors"
                >
                  Visit Project <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Mobile View - App Store List */}
      <div className="md:hidden space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-card border rounded-xl overflow-hidden transition-all duration-300"
          >
            <div
              className="p-4 flex gap-4 items-center cursor-pointer active:bg-muted/50 transition-colors"
              onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
            >
              <div className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border ${project.bgColor} flex items-center justify-center`}>
                {project.deviceFrame === 'iphone' ? (
                  <div className="scale-[0.35] origin-center">
                    <PhoneFrame>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </PhoneFrame>
                  </div>
                ) : project.deviceFrame === 'browser' ? (
                  <div className="scale-[0.25] origin-center w-64">
                    <BrowserFrame>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </BrowserFrame>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-12 h-12 object-contain"
                  />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base truncate">{project.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-tight mt-1">
                  {project.shortDescription}
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 text-muted-foreground"
              >
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${expandedId === project.id ? 'rotate-180' : ''}`} />
              </Button>
            </div>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                expandedId === project.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-6 pt-2 space-y-5 border-t">
                  <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                    {project.description}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge 
                        key={i} 
                        variant="outline"
                        className="font-normal text-xs bg-background"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <Button 
                    asChild 
                    className="w-full rounded-full font-semibold"
                  >
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      OPEN
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}