import { Switch, Route } from "wouter";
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
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import AuthModal from "@/components/auth-modal";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/features" component={Features} />
      <Route path="/smart-documentation" component={SmartDocumentation} />
      <Route path="/interview-copilot" component={InterviewCopilot} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [authModal, setAuthModal] = useState<"login" | "signup" | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-primary-bg text-white">
          <Navigation onAuthModal={setAuthModal} />
          <main className="pt-16">
            <Router />
          </main>
          <Footer />
          <AuthModal 
            type={authModal} 
            onClose={() => setAuthModal(null)}
            onSwitch={(type) => setAuthModal(type)}
          />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
