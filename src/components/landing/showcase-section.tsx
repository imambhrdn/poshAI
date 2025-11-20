"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Star,
  User,
  Quote,
  Sparkles,
  Camera,
  Palette,
  Zap,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ShowcaseItem {
  id: string;
  original: string;
  plushie: string;
  style: string;
  title: string;
  description: string;
  user: {
    name: string;
    avatar: string;
    rating: number;
    testimonial: string;
  };
  stats: {
    processingTime: string;
    quality: string;
    style: string;
  };
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: "1",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/bottts/svg?seed=plushie1",
    style: "cute-anime",
    title: "Family Pet Portrait",
    description: "Transformed our beloved dog into a kawaii plushie that looks exactly like him!",
    user: {
      name: "Sarah Johnson",
      avatar: "SJ",
      rating: 5,
      testimonial: "Absolutely amazed by the quality! The plushie captures our dog's personality perfectly."
    },
    stats: {
      processingTime: "45 seconds",
      quality: "Premium",
      style: "Cute Anime"
    }
  },
  {
    id: "2",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/avataaars/svg?seed=plushie2",
    style: "realistic",
    title: "Self Portrait Gift",
    description: "Created a personalized plushie for my girlfriend's birthday - she loved it!",
    user: {
      name: "Mike Chen",
      avatar: "MC",
      rating: 5,
      testimonial: "The realistic style is incredible. It looks like a miniature version of me!"
    },
    stats: {
      processingTime: "1 minute 20 seconds",
      quality: "Ultra",
      style: "Realistic"
    }
  },
  {
    id: "3",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=plushie3",
    style: "chibi",
    title: "Game Character Fan Art",
    description: "Turned my favorite game character into an adorable chibi plushie.",
    user: {
      name: "Alex Rivera",
      avatar: "AR",
      rating: 5,
      testimonial: "Perfect for my gaming setup! The chibi style is exactly what I wanted."
    },
    stats: {
      processingTime: "35 seconds",
      quality: "Standard",
      style: "Chibi"
    }
  },
  {
    id: "4",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/pixel-art/svg?seed=plushie4",
    style: "cartoon",
    title: "Baby's First Toy",
    description: "Made a safe, adorable plushie of our newborn for her nursery.",
    user: {
      name: "Emma Thompson",
      avatar: "ET",
      rating: 5,
      testimonial: "It&apos;s become her favorite toy! So soft and perfectly captures her features."
    },
    stats: {
      processingTime: "50 seconds",
      quality: "Premium",
      style: "Cartoon"
    }
  },
  {
    id: "5",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/lorelei/svg?seed=plushie5",
    style: "artistic",
    title: "Wedding Keepsake",
    description: "Created artistic plushies of our wedding photo as anniversary gifts.",
    user: {
      name: "David & Lisa Park",
      avatar: "DP",
      rating: 5,
      testimonial: "The artistic style made our wedding photo even more special. Perfect keepsakes!"
    },
    stats: {
      processingTime: "1 minute 45 seconds",
      quality: "Ultra",
      style: "Artistic"
    }
  },
  {
    id: "6",
    original: "/api/placeholder/400/400",
    plushie: "https://api.dicebear.com/7.x/shapes/svg?seed=plushie6",
    style: "minimalist",
    title: "Corporate Mascot",
    description: "Simplified our company logo into a clean minimalist plushie design.",
    user: {
      name: "Jordan Taylor",
      avatar: "JT",
      rating: 5,
      testimonial: "Great for our office! The minimalist style keeps it professional yet fun."
    },
    stats: {
      processingTime: "25 seconds",
      quality: "Standard",
      style: "Minimalist"
    }
  }
];

export function ShowcaseSection() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Camera className="w-4 h-4" />
              Real Results
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              See What People Are Creating
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover amazing plushie designs created by our community. From beloved pets to personalized gifts, see the magic in action.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                10K+
              </div>
              <div className="text-sm text-muted-foreground">Happy Creators</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                50K+
              </div>
              <div className="text-sm text-muted-foreground">Plushies Made</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                4.9★
              </div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                6
              </div>
              <div className="text-sm text-muted-foreground">Unique Styles</div>
            </div>
          </div>

          {/* Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {showcaseItems.map((item) => (
              <Card
                key={item.id}
                className={cn(
                  "overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer",
                  hoveredItem === item.id && "ring-2 ring-primary"
                )}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative">
                  {/* Before/After Images */}
                  <div className="grid grid-cols-2 gap-1 aspect-square">
                    <div className="relative group">
                      <img
                        src={item.original}
                        alt="Original"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm font-medium">Original</span>
                      </div>
                    </div>
                    <div className="relative group">
                      <img
                        src={item.plushie}
                        alt="Plushie"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm font-medium">Plushie</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating badge */}
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="gap-1">
                      <Star className="w-3 h-3" />
                      {item.user.rating}
                    </Badge>
                  </div>

                  {/* Style badge */}
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">
                      {item.stats.style}
                    </Badge>
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  {/* Title and description */}
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <Badge variant="outline" className="gap-1">
                      <Zap className="w-3 h-3" />
                      {item.stats.processingTime}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <Sparkles className="w-3 h-3" />
                      {item.stats.quality}
                    </Badge>
                  </div>

                  {/* User testimonial */}
                  <div className="border-t pt-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-white">
                          {item.user.avatar}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{item.user.name}</span>
                          <div className="flex">
                            {[...Array(item.user.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          &quot;{item.user.testimonial}&quot;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-6 pt-8">
            <Card className="p-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-2">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">
                  Ready to Create Your Own?
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join thousands of happy creators who&apos;ve turned their precious memories into adorable plushie designs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Creating Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg">
                    <Quote className="w-5 h-5 mr-2" />
                    Read More Stories
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}