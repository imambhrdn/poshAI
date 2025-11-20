"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  Shield,
  Zap,
  Heart,
  Play,
  Star,
  CheckCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-blue-950/20" />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Badge variant="secondary" className="gap-1 px-3 py-1">
              <Shield className="w-3 h-3" />
              Privacy First
            </Badge>
            <Badge variant="secondary" className="gap-1 px-3 py-1">
              <Zap className="w-3 h-3" />
              AI-Powered
            </Badge>
            <Badge variant="secondary" className="gap-1 px-3 py-1">
              <Star className="w-3 h-3" />
              Premium Quality
            </Badge>
          </div>

          {/* Main headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Transform Your Photos
              </span>
              <br />
              <span className="text-foreground">
                Into Custom Plushies
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              Upload any image and watch our AI create adorable, personalized plushie designs.
              Perfect for gifts, keepsakes, and unique decorations.
            </p>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-background"
                  />
                ))}
              </div>
              <span className="text-sm font-medium">10,000+ happy users</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.9/5 rating</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToDemo}
              className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Try It Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={scrollToFeatures}
              className="text-lg px-8 py-6 border-2 hover:bg-accent transition-all duration-200"
            >
              <Play className="w-5 h-5 mr-2" />
              See How It Works
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-2 text-center p-4 rounded-lg bg-background/50 backdrop-blur-sm border">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Get your plushie design in under 2 minutes</p>
            </div>

            <div className="flex flex-col items-center space-y-2 text-center p-4 rounded-lg bg-background/50 backdrop-blur-sm border">
              <div className="w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                <Heart className="w-6 h-6 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="font-semibold">Multiple Styles</h3>
              <p className="text-sm text-muted-foreground">Choose from 6+ artistic styles</p>
            </div>

            <div className="flex flex-col items-center space-y-2 text-center p-4 rounded-lg bg-background/50 backdrop-blur-sm border">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold">High Quality</h3>
              <p className="text-sm text-muted-foreground">Professional-grade results every time</p>
            </div>
          </div>

          {/* Demo preview hint */}
          <div className="pt-8">
            <Button
              variant="ghost"
              onClick={scrollToDemo}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="mr-2">See interactive demo below</span>
              <ArrowRight className="w-4 h-4 animate-bounce" />
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}