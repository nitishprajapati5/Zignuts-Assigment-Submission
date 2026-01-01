import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h2 className="text-2xl font-bold">Medium</h2>
            <div className="hidden md:flex gap-6">
              <a href="#" className="text-foreground hover:text-muted-foreground transition-colors">
                Our story
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">
              <a href="/login">Sign in</a>
            </Button>
            <Button variant="default">
              <a href="/register">Get Started</a>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
