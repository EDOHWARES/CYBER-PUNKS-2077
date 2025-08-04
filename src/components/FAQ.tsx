import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is Cyberpunks 2077?",
      answer: "Cyberpunks 2077 is a collection of 10,000 unique NFTs living on the Ethereum blockchain. Each cyberpunk is algorithmically generated with over 200+ traits across multiple categories, creating truly unique digital collectibles that represent the future of digital ownership."
    },
    {
      question: "How much does it cost to mint?",
      answer: "Each Cyberpunk NFT costs 0.08 ETH to mint. This price includes the NFT itself and all future utility benefits. There are no additional fees from our side, though you'll need to pay standard Ethereum gas fees for the transaction."
    },
    {
      question: "How do I mint a Cyberpunk NFT?",
      answer: "To mint, you'll need to connect your Ethereum wallet (like MetaMask), ensure you have enough ETH to cover the mint price plus gas fees, then click the 'Mint Now' button on our website. The minting process is random, so you won't know which traits your Cyberpunk will have until after minting."
    },
    {
      question: "What blockchain are the NFTs on?",
      answer: "All Cyberpunks 2077 NFTs are minted on the Ethereum blockchain as ERC-721 tokens. This ensures maximum compatibility with wallets, marketplaces, and other Web3 applications. We chose Ethereum for its security, decentralization, and widespread adoption."
    },
    {
      question: "What utility do holders get?",
      answer: "Holders receive exclusive access to our Discord community, voting rights on future project decisions, early access to future drops, free airdrops of companion NFTs, merchandise discounts, and access to our upcoming play-to-earn game where your Cyberpunk can be used as a playable character."
    },
    {
      question: "Can I trade my NFT?",
      answer: "Absolutely! Once minted, your Cyberpunk NFT is yours to do with as you please. You can trade it on popular marketplaces like OpenSea, LooksRare, or any other platform that supports ERC-721 tokens. You maintain full ownership and control over your digital asset."
    },
    {
      question: "What makes each NFT unique?",
      answer: "Each Cyberpunk is generated from over 200 traits across 15+ categories including background, body type, armor, weapons, accessories, and special effects. Some traits are extremely rare (as low as 0.001%), making certain combinations highly sought after by collectors."
    },
    {
      question: "Is there a roadmap for the project?",
      answer: "Yes! Our roadmap includes four main phases: Foundation (completed), Community Building (75% complete), Metaverse Integration (upcoming), and Future Expansion (planned). Each phase unlocks new utilities and experiences for holders, including 3D avatars, gaming integration, and DAO governance."
    },
    {
      question: "How can I verify the rarity of my NFT?",
      answer: "Once minted, you can check your NFT's rarity on popular rarity tracking websites or through our official Discord bot. Each trait has a specific rarity percentage, and the combination of traits determines your NFT's overall rarity ranking within the collection."
    },
    {
      question: "What if I have technical issues?",
      answer: "If you encounter any technical issues during minting or have questions about your NFT, please reach out to our support team through Discord or Telegram. Our community moderators and technical team are available 24/7 to help resolve any problems you might experience."
    }
  ];

  return (
    <section id="faq" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyber">Frequently Asked </span>
            <span className="text-accent">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers. Find everything you need to know 
            about minting, trading, and the future of Cyberpunks 2077.
          </p>
        </div>

        <div className="animate-slide-up">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="nft-card border-none"
              >
                <AccordionTrigger className="text-left hover:no-underline text-lg font-semibold text-cyber hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-16">
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-cyber mb-4">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our community is here to help! Join our Discord or Telegram for real-time support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-neon px-6 py-3 rounded-lg font-bold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[var(--glow-primary)] hover:scale-105 border-2 border-primary bg-transparent">
                Join Discord
              </button>
              <button className="btn-cyber px-6 py-3 rounded-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[var(--glow-primary)] border border-primary/20 bg-gradient-to-r from-primary to-secondary">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;