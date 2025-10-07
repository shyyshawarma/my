import { Button } from "@/components/ui/button";
import { ChevronDown, Phone } from "lucide-react";

const Navbar = () => {
  return (
    <>
      {/* Top Government Bar */}
      <div className="bg-gov-bar text-gov-bar-foreground py-2 px-6 flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/150px-Emblem_of_India.svg.png" 
              alt="Government of India" 
              className="h-6 w-auto invert brightness-0 contrast-100"
            />
            <span className="font-medium">Government of India</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hover:underline">Skip to Main Content</button>
          <div className="flex items-center gap-2">
            <button className="hover:opacity-80">-A</button>
            <button className="hover:opacity-80">A</button>
            <button className="hover:opacity-80">A+</button>
          </div>
          <button className="flex items-center gap-1 hover:opacity-80">
            <span>🌐</span>
            <span>English</span>
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/150px-Emblem_of_India.svg.png" 
                  alt="Government Emblem" 
                  className="h-12 w-auto"
                />
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Ministry of Mines</div>
                  <div className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    	National Institute of Rock Mechanics (NIRM)
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Dashboard
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Predictions
                <ChevronDown className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Analytics
                <ChevronDown className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                Reports
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="gap-2">
                <Phone className="h-4 w-4" />
                Contact Us
              </Button>
              <Button size="sm" className="bg-accent hover:bg-accent/90">
                Admin Portal
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
