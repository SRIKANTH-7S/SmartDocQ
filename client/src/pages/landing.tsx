import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* AI-Powered Documentation Badge */}
          <div className="inline-flex items-center px-4 py-2 mb-8 bg-card-bg/50 border border-primary-blue/30 rounded-full">
            <Zap className="text-primary-blue mr-2 h-4 w-4" />
            <span className="text-primary-blue text-sm font-medium">AI-Powered Documentation</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            SmartDocQ
            <br />
            <span className="text-primary-blue">Your AI Assistant for</span>
            <br />
            Smarter Document Q&A
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
            Transforming document search into a smart, interactive experience. Get instant answers, prepare for interviews, and unlock the power of your documents.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/features">
              <Button
                size="lg"
                className="bg-primary-blue hover:bg-blue-600 px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105"
                data-testid="button-get-started"
              >
                Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-border-color hover:border-text-secondary px-8 py-4 text-lg font-semibold transition-colors"
              data-testid="button-watch-demo"
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
