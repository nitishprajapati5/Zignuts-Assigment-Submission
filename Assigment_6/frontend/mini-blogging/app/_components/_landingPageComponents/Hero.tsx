import { Button } from "@/components/ui/button";


const Hero = () => {
  return (
    
    <section className="py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Where ideas come to life
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
          Discover stories, thinking, and expertise from writers on any topic.
        </p>
        <Button size="lg" className="text-lg px-8 py-6">
          Start reading
        </Button>
      </div>
    </section>
  );
};

export default Hero;
