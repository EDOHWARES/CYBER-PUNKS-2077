import { CheckCircle, Circle, Clock, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Roadmap = () => {
  const roadmapItems = [
    {
      phase: "Phase 1",
      title: "Launch & Foundation",
      status: "completed",
      percentage: "100%",
      items: [
        "10,000 Cyberpunk NFTs minted",
        "Community Discord server launch",
        "OpenSea marketplace listing",
        "Holder verification system"
      ]
    },
    {
      phase: "Phase 2", 
      title: "Community Building",
      status: "active",
      percentage: "75%",
      items: [
        "Exclusive holder events",
        "Partner collaborations",
        "Merchandise store launch",
        "Community governance voting"
      ]
    },
    {
      phase: "Phase 3",
      title: "Metaverse Integration",
      status: "upcoming",
      percentage: "0%",
      items: [
        "3D Cyberpunk avatars",
        "Virtual world integration",
        "Play-to-earn game launch",
        "Staking rewards program"
      ]
    },
    {
      phase: "Phase 4",
      title: "Future Expansion",
      status: "planned",
      percentage: "0%",
      items: [
        "Generation 2 collection",
        "DAO governance launch",
        "Real-world utility expansion",
        "Global brand partnerships"
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="text-primary" size={24} />;
      case "active":
        return <Zap className="text-accent animate-pulse" size={24} />;
      case "upcoming":
        return <Clock className="text-secondary" size={24} />;
      default:
        return <Circle className="text-muted-foreground" size={24} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-primary";
      case "active":
        return "bg-accent";
      case "upcoming":
        return "bg-secondary";
      default:
        return "bg-muted";
    }
  };

  return (
    <section id="roadmap" className="py-20 px-4 bg-cosmic">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">Project </span>
            <span className="text-accent">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our journey into the future of digital collectibles and community building.
            Track our progress and see what's coming next.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-secondary"></div>

          <div className="space-y-12">
            {roadmapItems.map((item, index) => (
              <div 
                key={item.phase}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } animate-slide-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 -translate-y-1 z-10">
                  <div className={`w-8 h-8 rounded-full ${getStatusColor(item.status)} flex items-center justify-center shadow-lg`}>
                    {getStatusIcon(item.status)}
                  </div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'} ml-12 md:ml-0`}>
                  <div className="nft-card">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <Badge variant="outline" className="mb-2">
                          {item.phase}
                        </Badge>
                        <h3 className="text-2xl font-bold text-cyber">{item.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-accent">{item.percentage}</div>
                        <div className="text-sm text-muted-foreground">Complete</div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-muted rounded-full h-2 mb-6">
                      <div 
                        className={`h-full ${getStatusColor(item.status)} rounded-full transition-all duration-1000`}
                        style={{ width: item.percentage }}
                      />
                    </div>

                    <ul className="space-y-3">
                      {item.items.map((subItem, subIndex) => (
                        <li key={subIndex} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            item.status === 'completed' ? 'bg-primary' :
                            item.status === 'active' ? 'bg-accent' : 'bg-muted'
                          }`} />
                          <span className="text-foreground">{subItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;