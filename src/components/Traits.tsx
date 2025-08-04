import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Traits = () => {
  const traitCategories = [
    {
      name: "Background",
      traits: [
        { name: "Cyber City", rarity: "15%", color: "bg-primary" },
        { name: "Digital Void", rarity: "8%", color: "bg-secondary" },
        { name: "Neon Matrix", rarity: "12%", color: "bg-accent" },
        { name: "Quantum Space", rarity: "5%", color: "bg-destructive" },
      ]
    },
    {
      name: "Body",
      traits: [
        { name: "Chrome Armor", rarity: "20%", color: "bg-primary" },
        { name: "Bio-Tech Suit", rarity: "15%", color: "bg-secondary" },
        { name: "Holographic", rarity: "3%", color: "bg-accent" },
        { name: "Energy Form", rarity: "1%", color: "bg-destructive" },
      ]
    },
    {
      name: "Eyes",
      traits: [
        { name: "Laser Red", rarity: "25%", color: "bg-primary" },
        { name: "Cyber Blue", rarity: "22%", color: "bg-secondary" },
        { name: "Neon Pink", rarity: "18%", color: "bg-accent" },
        { name: "Void Black", rarity: "10%", color: "bg-destructive" },
      ]
    },
    {
      name: "Accessories",
      traits: [
        { name: "Neural Implant", rarity: "30%", color: "bg-primary" },
        { name: "Holo Visor", rarity: "15%", color: "bg-secondary" },
        { name: "Quantum Crown", rarity: "2%", color: "bg-accent" },
        { name: "Data Wings", rarity: "0.5%", color: "bg-destructive" },
      ]
    }
  ];

  return (
    <section id="traits" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">Traits & </span>
            <span className="text-accent">Rarity</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each Cyberpunk is algorithmically generated from over 200+ traits across multiple categories.
            Discover the rarity of each attribute and find your perfect digital identity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {traitCategories.map((category, index) => (
            <Card 
              key={category.name} 
              className="nft-card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-cyber text-xl">{category.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {category.traits.map((trait) => (
                  <div key={trait.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${trait.color} shadow-lg`} />
                      <span className="font-medium">{trait.name}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {trait.rarity}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">200+</div>
            <div className="text-muted-foreground">Unique Traits</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-secondary">15</div>
            <div className="text-muted-foreground">Categories</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-accent">0.01%</div>
            <div className="text-muted-foreground">Rarest Trait</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">10,000</div>
            <div className="text-muted-foreground">Unique NFTs</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Traits;