import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, MessageSquare, Users, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cosmic border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cyber">CYBERPUNKS 2077</h3>
            <p className="text-muted-foreground">
              The future of digital collectibles. 10,000 unique cyberpunk warriors 
              living on the Ethereum blockchain.
            </p>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" className="btn-neon">
                <MessageSquare size={16} />
              </Button>
              <Button variant="outline" size="sm" className="btn-neon">
                <ExternalLink size={16} />
              </Button>
              <Button variant="outline" size="sm" className="btn-neon">
                <Users size={16} />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#traits" className="text-muted-foreground hover:text-primary transition-colors">
                  Traits & Rarity
                </a>
              </li>
              <li>
                <a href="#roadmap" className="text-muted-foreground hover:text-primary transition-colors">
                  Roadmap
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-muted-foreground hover:text-primary transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Community</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Discord Server
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Twitter/X
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Telegram Chat
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  OpenSea
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Etherscan
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">10,000</div>
            <div className="text-sm text-muted-foreground">Total Supply</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">7,432</div>
            <div className="text-sm text-muted-foreground">Minted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">8,547</div>
            <div className="text-sm text-muted-foreground">Holders</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">0.12 ETH</div>
            <div className="text-sm text-muted-foreground">Floor Price</div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © 2024 Cyberpunks 2077. All rights reserved.
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="text-red-500" size={16} />
            <span>by the Cyberpunk team</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Contract: 0x1234...5678
          </div>
        </div>

        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      </div>
    </footer>
  );
};

export default Footer;