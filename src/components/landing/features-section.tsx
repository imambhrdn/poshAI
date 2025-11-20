"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Palette,
  Heart,
  Shield,
  Globe,
  Smartphone,
  Users,
  Gift,
  Sparkles,
  CheckCircle,
  Star,
  ArrowRight,
  Download,
  Share2,
  Clock,
  Upload
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  benefits: string[];
  highlighted?: boolean;
}

interface StyleFeature {
  name: string;
  description: string;
  icon: React.ElementType;
  useCase: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    title: "Lightning Fast Generation",
    description: "Get your custom plushie design in under 2 minutes with our optimized AI pipeline.",
    benefits: [
      "Average processing time: 45 seconds",
      "Real-time progress tracking",
      "Instant preview and adjustments"
    ],
    highlighted: true
  },
  {
    icon: Palette,
    title: "6 Unique Artistic Styles",
    description: "Choose from cute anime to realistic designs. Each style is carefully crafted to capture the essence of your image.",
    benefits: [
      "Cute Anime & Chibi styles",
      "Realistic & Cartoon options",
      "Artistic & Minimalist designs"
    ]
  },
  {
    icon: Heart,
    title: "Perfect for Every Occasion",
    description: "Create personalized gifts, keepsakes, and decorations that people will cherish forever.",
    benefits: [
      "Birthday & holiday gifts",
      "Memorial keepsakes",
      "Pet portraits & family memories"
    ]
  },
  {
    icon: Shield,
    title: "Privacy & Security First",
    description: "Your images are processed securely and never shared. We prioritize your privacy above everything else.",
    benefits: [
      "Encrypted uploads",
      "Auto-delete after 30 days",
      "GDPR compliant"
    ]
  },
  {
    icon: Globe,
    title: "Worldwide Accessibility",
    description: "Available in multiple languages and optimized for global users with localized payment options.",
    benefits: [
      "10+ languages supported",
      "Multiple payment methods",
      "24/7 customer support"
    ]
  },
  {
    icon: Smartphone,
    title: "Works on All Devices",
    description: "Seamless experience across desktop, tablet, and mobile. Create anywhere, anytime.",
    benefits: [
      "Responsive design",
      "Mobile-optimized interface",
      "Offline progress saving"
    ]
  }
];

const styleFeatures: StyleFeature[] = [
  {
    name: "Cute Anime",
    description: "Adorable kawaii style with big expressive eyes and charming features",
    icon: Sparkles,
    useCase: "Perfect for pets, children, and creating heartwarming gifts"
  },
  {
    name: "Realistic",
    description: "Lifelike plushie design with accurate proportions and textures",
    icon: CheckCircle,
    useCase: "Ideal for portraits, memorial pieces, and professional keepsakes"
  },
  {
    name: "Cartoon",
    description: "Fun and playful style with bold lines and vibrant colors",
    icon: Palette,
    useCase: "Great for characters, logos, and creating cheerful decorations"
  },
  {
    name: "Chibi",
    description: "Super cute miniature style with exaggerated cute features",
    icon: Heart,
    useCase: "Perfect for couples, friends, and creating adorable collectibles"
  },
  {
    name: "Minimalist",
    description: "Clean and simple design focusing on essential features",
    icon: Star,
    useCase: "Excellent for corporate gifts, modern decor, and subtle elegance"
  },
  {
    name: "Artistic",
    description: "Creative interpretation with unique artistic flourishes",
    icon: Gift,
    useCase: "Best for special occasions, artistic projects, and one-of-a-kind pieces"
  }
];

export function FeaturesSection() {
  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Star className="w-4 h-4" />
              Premium Features
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose PoshAI?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the features that make PoshAI the leading AI-powered plushie generator. From lightning-fast processing to artistic excellence.
            </p>
          </div>

          {/* Main Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card
                  key={index}
                  className={cn(
                    "p-6 transition-all duration-300 hover:shadow-lg hover:scale-105",
                    feature.highlighted && "border-2 border-primary shadow-lg bg-gradient-to-br from-primary/5 to-transparent"
                  )}
                >
                  <div className="space-y-4">
                    <div className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center",
                      feature.highlighted
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                        : "bg-muted"
                    )}>
                      <IconComponent className={cn(
                        "w-7 h-7",
                        !feature.highlighted && "text-muted-foreground"
                      )} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Styles Showcase */}
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold">
                6 Artistic Styles to Choose From
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Each style is carefully crafted to bring out the best in your images. Find the perfect match for your vision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {styleFeatures.map((style, index) => {
                const IconComponent = style.icon;
                return (
                  <Card key={index} className="p-6 hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{style.name}</h4>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {style.description}
                      </p>

                      <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
                        <span className="font-medium">Perfect for:</span> {style.useCase}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Process Timeline */}
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold">
                How It Works
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Creating your custom plushie is as easy as 1-2-3. Get started in seconds and enjoy your design in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  1
                </div>
                <h4 className="text-xl font-semibold">Upload Your Image</h4>
                <p className="text-muted-foreground">
                  Drag and drop any image. Our AI works with photos, drawings, or any visual content.
                </p>
                <div className="flex justify-center">
                  <Badge variant="secondary" className="gap-1">
                    <Upload className="w-3 h-3" />
                    Supports JPG, PNG, WebP, GIF
                  </Badge>
                </div>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                  2
                </div>
                <h4 className="text-xl font-semibold">Customize Your Design</h4>
                <p className="text-muted-foreground">
                  Choose your style, size, and details. Add accessories or special touches to make it unique.
                </p>
                <div className="flex justify-center">
                  <Badge variant="secondary" className="gap-1">
                    <Palette className="w-3 h-3" />
                    6+ Styles Available
                  </Badge>
                </div>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center text-white text-2xl font-bold">
                  3
                </div>
                <h4 className="text-xl font-semibold">Get Your Plushie</h4>
                <p className="text-muted-foreground">
                  Receive your high-quality plushie design instantly. Download, share, or order a physical version.
                </p>
                <div className="flex justify-center">
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="w-3 h-3" />
                    Ready in 2 minutes
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-8 pt-8">
            <Card className="p-8 md:p-12 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-blue-950/20 border-2">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Ready to Transform Your Images?
                  </h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Join thousands of creators who&apos;ve already made their memories into adorable plushie designs. Start your creative journey today!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={scrollToDemo}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Try It Free Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    <Gift className="w-5 h-5 mr-2" />
                    View Examples
                  </Button>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    No credit card required
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Free design preview
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Cancel anytime
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}