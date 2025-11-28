import logo from "@/assets/gurumisha-logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/">
            <img
              src={logo}
              alt="Gurumisha Boychild Initiative Logo"
              className="h-16 md:h-20 w-auto"
            />
          </Link>
          <nav>
            <Link to="/gallery" className="text-lg font-medium text-primary hover:underline">
              Gallery
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
