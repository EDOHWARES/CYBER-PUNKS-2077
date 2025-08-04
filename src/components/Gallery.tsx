import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import nft1 from "@/assets/nft-1.jpg";
import nft2 from "@/assets/nft-2.jpg";
import nft3 from "@/assets/nft-3.jpg";

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nfts = [
    {
      id: 1337,
      name: "Cyber Warrior #1337",
      image: nft1,
      rarity: "Legendary",
      rarityPercentage: "0.01%",
      price: "0.08 ETH",
      traits: ["Chrome Armor", "Laser Eyes", "Neural Crown", "Digital Void"]
    },
    {
      id: 2456,
      name: "Holographic Entity #2456", 
      image: nft2,
      rarity: "Epic",
      rarityPercentage: "0.5%",
      price: "0.08 ETH",
      traits: ["Energy Form", "Void Eyes", "Quantum Wings", "Cyber City"]
    },
    {
      id: 9999,
      name: "Digital Phoenix #9999",
      image: nft3,
      rarity: "Mythic",
      rarityPercentage: "0.001%",
      price: "0.08 ETH",
      traits: ["Fire Energy", "Binary Wings", "Neon Core", "Matrix Space"]
    },
    {
      id: 420,
      name: "Neon Guardian #420",
      image: nft1,
      rarity: "Rare",
      rarityPercentage: "2%",
      price: "0.08 ETH",
      traits: ["Bio-Tech Suit", "Cyber Blue", "Holo Visor", "Neon Matrix"]
    },
    {
      id: 777,
      name: "Quantum Keeper #777",
      image: nft2,
      rarity: "Epic",
      rarityPercentage: "1%",
      price: "0.08 ETH",
      traits: ["Holographic", "Pink Neon", "Data Wings", "Quantum Space"]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(nfts.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(nfts.length / 3)) % Math.ceil(nfts.length / 3));
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Mythic":
        return "bg-gradient-to-r from-yellow-400 to-orange-500";
      case "Legendary":
        return "bg-gradient-to-r from-purple-500 to-pink-500";
      case "Epic":
        return "bg-gradient-to-r from-blue-500 to-cyan-500";
      case "Rare":
        return "bg-gradient-to-r from-green-500 to-emerald-500";
      default:
        return "bg-muted";
    }
  };

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">NFT </span>
            <span className="text-accent">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of unique cyberpunk warriors. Each NFT tells a story
            of the digital future and represents true ownership in the metaverse.
          </p>
        </div>

        {/* Gallery Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: Math.ceil(nfts.length / 3) }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-3 gap-6 p-4">
                    {nfts.slice(slideIndex * 3, slideIndex * 3 + 3).map((nft, index) => (
                      <div 
                        key={nft.id}
                        className="nft-card animate-slide-up group"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="relative overflow-hidden rounded-lg mb-4">
                          <img 
                            src={nft.image} 
                            alt={nft.name}
                            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute top-4 right-4">
                            <Badge className={`${getRarityColor(nft.rarity)} text-white border-0`}>
                              {nft.rarity}
                            </Badge>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          >
                            <ExternalLink size={16} />
                          </Button>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-bold text-cyber">{nft.name}</h3>
                              <p className="text-sm text-accent">{nft.rarityPercentage} rarity</p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-primary">{nft.price}</div>
                              <div className="text-xs text-muted-foreground">Current Price</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">Traits:</p>
                            <div className="flex flex-wrap gap-1">
                              {nft.traits.map((trait) => (
                                <Badge key={trait} variant="outline" className="text-xs">
                                  {trait}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <Button className="w-full btn-neon">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
          >
            <ChevronRight size={20} />
          </Button>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(nfts.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" className="btn-cyber">
            View Full Collection on OpenSea
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;