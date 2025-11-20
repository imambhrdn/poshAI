"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Shield, Upload, ArrowRight, CheckCircle } from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
  stat?: string;
}

const features: Feature[] = [
  {
    title: "Lightning Fast",
    description: "Get your plushie design in under 2 minutes with optimized AI processing.",
    icon: Zap,
    stat: "< 2 min"
  },
  {
    title: "Privacy First",
    description: "Your images are encrypted and automatically deleted after 30 days.",
    icon: Shield,
    stat: "100% Private"
  },
  {
    title: "Easy Upload",
    description: "Simply drag and drop your image. Supports all major formats.",
    icon: Upload,
    stat: "One Click"
  }
];

export function FeaturesSection() {
  const scrollToStudio = () => {
    const element = document.getElementById('studio');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-24">
          {/* Header */}
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Simple. Fast. Professional.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Experience the most straightforward way to transform your photos into custom plushie designs.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="p-8 text-center hover:shadow-medium transition-smooth">
                  <div className="space-y-6">
                    <div className="w-16 h-16 mx-auto rounded-lg bg-secondary flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    {feature.stat && (
                      <div className="text-3xl font-mono font-bold">
                        {feature.stat}
                      </div>
                    )}
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Process Steps */}
          <div className="space-y-20">
            <div className="text-center space-y-6">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                How It Works
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three simple steps to create your perfect plushie design.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {/* Step 1 */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    1
                  </div>
                  <div className="h-px bg-border flex-1 hidden md:block" />
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-semibold">
                    Upload Image
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Drag and drop any photo or image. Our AI works with portraits, pets, and artwork.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    2
                  </div>
                  <div className="h-px bg-border flex-1 hidden md:block" />
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-semibold">
                    Choose Style
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Select from 6 artistic styles and customize size, colors, and special details.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    3
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-semibold">
                    Get Design
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Download your high-quality plushie design or order a physical version.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-10">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                Ready to Create?
              </h3>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Join thousands of users who have transformed their photos into unique plushie designs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={scrollToStudio}
                className="text-base px-8 py-4 h-auto"
              >
                Try It Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span>No signup required</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Free preview</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Instant results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}