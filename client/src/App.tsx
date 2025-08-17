import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Features from "@/pages/features";
import SmartDocumentation from "@/pages/smart-documentation";
import InterviewCopilot from "@/pages/interview-copilot";
import Upload from "@/pages/upload";
import UploadResume from "@/pages/upload-resume";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import AuthModal from "@/components/auth-modal";

function Router({ isAuthenticated, onAuthModal }: { isAuthenticated: boolean; onAuthModal: (type: "login" | "signup") => void }) {
  return (
    <Switch>
      <Route path="/">
        <Landing isAuthenticated={isAuthenticated} onAuthModal={onAuthModal} />
      </Route>
      <Route path="/features" component={Features} />
      <Route path="/smart-documentation" component={SmartDocumentation} />
      <Route path="/interview-copilot" component={InterviewCopilot} />
      <Route path="/upload" component={Upload} />
      <Route path="/upload-resume" component={UploadResume} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [authModal, setAuthModal] = useState<"login" | "signup" | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [location] = useLocation();

  const handleAuthSuccess = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
    setAuthModal(null);
  };

  // Routes that handle their own navigation
  const fullscreenRoutes = ['/smart-documentation', '/interview-copilot', '/upload', '/upload-resume'];
  const isFullscreenRoute = fullscreenRoutes.includes(location);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-primary-bg text-white">
          {!isFullscreenRoute && (
            <Navigation 
              onAuthModal={setAuthModal} 
              isAuthenticated={isAuthenticated}
              userEmail={userEmail}
            />
          )}
          <main className={!isFullscreenRoute ? "pt-16" : ""}>
            <Router isAuthenticated={isAuthenticated} onAuthModal={setAuthModal} />
          </main>
          {!isFullscreenRoute && <Footer />}
          <AuthModal 
            type={authModal} 
            onClose={() => setAuthModal(null)}
            onSwitch={(type) => setAuthModal(type)}
            onAuthSuccess={handleAuthSuccess}
          />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
