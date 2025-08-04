import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, Users, Heart, ExternalLink } from "lucide-react";

const Community = () => {
  const socialLinks = [
    {
      name: "Discord",
      description: "Join our community of 50k+ holders",
      members: "50,234",
      icon: MessageSquare,
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/20",
      href: "#"
    },
    {
      name: "Twitter/X",
      description: "Follow for latest updates and announcements",
      members: "125k",
      icon: ExternalLink,
      color: "text-blue-400", 
      bgColor: "bg-blue-500/20",
      href: "#"
    },
    {
      name: "Telegram",
      description: "Real-time chat and community discussions",
      members: "28k",
      icon: Users,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/20",
      href: "#"
    }
  ];

  const communityStats = [
    { label: "Total Holders", value: "8,547", icon: Users },
    { label: "Floor Price", value: "0.12 ETH", icon: Heart },
    { label: "Trading Volume", value: "2,847 ETH", icon: ExternalLink },
    { label: "Community Members", value: "203k+", icon: MessageSquare }
  ];

  return (
    <section id="community" className="py-20 px-4 bg-cosmic">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">Join the </span>
            <span className="text-accent">Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with fellow cyberpunks, share your collection, and stay updated 
            on the latest developments in our digital universe.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {communityStats.map((stat, index) => (
            <Card 
              key={stat.label}
              className="nft-card text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <stat.icon className="mx-auto mb-4 text-primary" size={32} />
                <div className="text-2xl font-bold text-cyber mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Links */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {socialLinks.map((social, index) => (
            <Card 
              key={social.name}
              className="nft-card group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${social.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <social.icon className={`${social.color}`} size={32} />
                </div>
                
                <h3 className="text-2xl font-bold text-cyber mb-2">{social.name}</h3>
                <p className="text-muted-foreground mb-4">{social.description}</p>
                
                <div className="text-3xl font-bold text-accent mb-4">{social.members}</div>
                <div className="text-sm text-muted-foreground mb-6">Members</div>
                
                <Button className="btn-neon w-full group-hover:scale-105 transition-transform duration-300">
                  Join {social.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Community Benefits */}
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-border">
          <h3 className="text-2xl font-bold text-center text-cyber mb-8">Holder Benefits</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Heart className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground">Exclusive Access</h4>
              <p className="text-sm text-muted-foreground">
                Private Discord channels, early access to drops, and exclusive events
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
                <Users className="text-secondary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground">Community Voting</h4>
              <p className="text-sm text-muted-foreground">
                Shape the future of the project through governance proposals
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <ExternalLink className="text-accent" size={24} />
              </div>
              <h4 className="font-semibold text-foreground">Future Airdrops</h4>
              <p className="text-sm text-muted-foreground">
                Receive free NFTs and tokens from future project launches
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="text-center mt-16">
          <div className="max-w-md mx-auto space-y-4">
            <h3 className="text-xl font-bold text-cyber">Stay Updated</h3>
            <p className="text-muted-foreground">
              Get the latest news and updates delivered to your inbox
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="btn-cyber">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;