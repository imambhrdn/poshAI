"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { ArrowRight, CheckCircle } from "lucide-react";

export function HeroSection() {
  const scrollToStudio = () => {
    const element = document.getElementById('studio');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Minimal background */}
      <div className="absolute inset-0 bg-background" />

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left content */}
            <div className="space-y-10 text-center lg:text-left">
              {/* Trust badges */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                <Badge variant="secondary">
                  Privacy First
                </Badge>
                <Badge variant="secondary">
                  AI-Powered
                </Badge>
                <Badge variant="secondary">
                  Studio Quality
                </Badge>
              </div>

              {/* Main headline */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                  Transform Photos
                  <br />
                  <span className="text-muted-foreground">
                    Into Custom Plushies
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Upload any photo and watch our AI create personalized plushie designs.
                  Perfect for unique gifts and keepsakes.
                </p>
              </div>

              {/* CTA button */}
              <div className="pt-4">
                <Button
                  size="lg"
                  onClick={scrollToStudio}
                  className="text-base px-8 py-4 h-auto"
                >
                  Start Creating
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              {/* Key features */}
              <div className="space-y-4 pt-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>No signup required</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Results in under 2 minutes</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>6+ artistic styles available</span>
                </div>
              </div>
            </div>

            {/* Right content - Before/After showcase */}
            <div className="space-y-6">
              <div className="relative">
                <BeforeAfterSlider
                  beforeSrc="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop&crop=face"
                  afterSrc="https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=800&h=600&fit=crop&crop=face"
                  beforeAlt="Original photo"
                  afterAlt="Plushie design"
                  className="h-[400px] md:h-[500px] lg:h-[600px]"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Drag to see the transformation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}