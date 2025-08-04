import { Button } from "@/components/ui/button";
import { Zap, Users, Clock } from "lucide-react";
import heroNft from "@/assets/hero-nft.jpg";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-cyber text-glow">CYBER</span>
                <br />
                <span className="text-foreground">PUNKS</span>
                <br />
                <span className="text-accent">2077</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Enter the future of digital ownership. 10,000 unique cyberpunk warriors 
                living on the blockchain, each with their own story to tell.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-primary">
                <Users size={20} />
                <span className="font-semibold">10,000 NFTs</span>
              </div>
              <div className="flex items-center gap-2 text-secondary">
                <Zap size={20} />
                <span className="font-semibold">0.08 ETH</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <Clock size={20} />
                <span className="font-semibold">7,432 Minted</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-cyber text-lg px-8 py-4">
                Mint Now - 0.08 ETH
              </Button>
              <Button size="lg" variant="outline" className="btn-neon text-lg px-8 py-4">
                View on OpenSea
              </Button>
            </div>

            {/* Mint Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Minting Progress</span>
                <span>7,432 / 10,000</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 animate-pulse-glow"
                  style={{ width: "74.32%" }}
                />
              </div>
            </div>
          </div>

          {/* Right Content - Featured NFT */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="nft-card max-w-md w-full animate-float">
                <img 
                  src={heroNft} 
                  alt="Featured Cyberpunk NFT" 
                  className="w-full h-auto rounded-lg"
                />
                <div className="mt-4 space-y-2">
                  <h3 className="text-xl font-bold text-cyber">Cyber Warrior #1337</h3>
                  <p className="text-muted-foreground">Legendary · 0.01% Rarity</p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-semibold">0.08 ETH</span>
                    <span className="text-accent text-sm">Available</span>
                  </div>
                </div>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-xl -z-10 animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;