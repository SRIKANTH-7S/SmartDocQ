import { Link } from "wouter";
import { DollarSign, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  onAuthModal: (type: "login" | "signup") => void;
  isAuthenticated?: boolean;
  userEmail?: string;
}

export default function Navigation({ onAuthModal, isAuthenticated = false, userEmail }: NavigationProps) {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary-bg/95 backdrop-blur-sm border-b border-border-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center cursor-pointer" data-testid="link-home">
            <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center mr-3">
              <DollarSign className="text-white text-lg" />
            </div>
            <span className="text-xl font-semibold">SmartDocQ</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection('features')}
              className="text-text-secondary hover:text-white transition-colors"
              data-testid="nav-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('demo')}
              className="text-text-secondary hover:text-white transition-colors"
              data-testid="nav-demo"
            >
              Demo
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-text-secondary hover:text-white transition-colors"
              data-testid="nav-reviews"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-text-secondary hover:text-white transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm">{userEmail}</span>
                </div>
              </div>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => onAuthModal("login")}
                  className="text-text-secondary hover:text-white transition-colors"
                  data-testid="button-login"
                >
                  Login
                </Button>
                <Button
                  onClick={() => onAuthModal("signup")}
                  className="bg-primary-blue hover:bg-blue-600 transition-colors"
                  data-testid="button-signup"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
