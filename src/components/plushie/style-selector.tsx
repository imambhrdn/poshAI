"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Sparkles, Star, Heart, Brush, Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlushieStyle, PlushieSize, DetailLevel, QualityLevel, CustomizationOptions } from "@/types/plushie";

interface StyleSelectorProps {
  selectedStyle: PlushieStyle;
  selectedSize: PlushieSize;
  detailLevel: DetailLevel;
  qualityLevel: QualityLevel;
  customization: CustomizationOptions;
  onStyleChange: (style: PlushieStyle) => void;
  onSizeChange: (size: PlushieSize) => void;
  onDetailLevelChange: (level: DetailLevel) => void;
  onQualityLevelChange: (level: QualityLevel) => void;
  onCustomizationChange: (customization: CustomizationOptions) => void;
}

const styleOptions = [
  {
    id: 'cute-anime' as PlushieStyle,
    name: 'Cute Anime',
    description: 'Adorable anime-style plushie with big eyes and kawaii features',
    icon: Sparkles,
    preview: '/api/placeholder/100/100',
  },
  {
    id: 'realistic' as PlushieStyle,
    name: 'Realistic',
    description: 'Lifelike plushie with realistic textures and proportions',
    icon: Camera,
    preview: '/api/placeholder/100/100',
  },
  {
    id: 'cartoon' as PlushieStyle,
    name: 'Cartoon',
    description: 'Fun cartoon-style with bold lines and vibrant colors',
    icon: Palette,
    preview: '/api/placeholder/100/100',
  },
  {
    id: 'chibi' as PlushieStyle,
    name: 'Chibi',
    description: 'Super cute chibi version with exaggerated features',
    icon: Heart,
    preview: '/api/placeholder/100/100',
  },
  {
    id: 'minimalist' as PlushieStyle,
    name: 'Minimalist',
    description: 'Simple, clean design with minimal details',
    icon: Star,
    preview: '/api/placeholder/100/100',
  },
  {
    id: 'artistic' as PlushieStyle,
    name: 'Artistic',
    description: 'Creative artistic interpretation with unique styling',
    icon: Brush,
    preview: '/api/placeholder/100/100',
  },
];

const sizeOptions = [
  { id: 'small' as PlushieSize, name: 'Small', description: '6-8 inches', price: '+$0' },
  { id: 'medium' as PlushieSize, name: 'Medium', description: '10-12 inches', price: '+$10' },
  { id: 'large' as PlushieSize, name: 'Large', description: '14-16 inches', price: '+$20' },
  { id: 'extra-large' as PlushieSize, name: 'Extra Large', description: '18+ inches', price: '+$35' },
];

const detailOptions = [
  { id: 'simple' as DetailLevel, name: 'Simple', description: 'Basic details, faster generation', price: '+$0' },
  { id: 'detailed' as DetailLevel, name: 'Detailed', description: 'Rich details and textures', price: '+$5' },
  { id: 'ultra-detailed' as DetailLevel, name: 'Ultra Detailed', description: 'Maximum detail and precision', price: '+$15' },
];

const qualityOptions = [
  { id: 'standard' as QualityLevel, name: 'Standard', description: 'Good quality for everyday use' },
  { id: 'premium' as QualityLevel, name: 'Premium', description: 'High quality with enhanced details', price: '+$10' },
  { id: 'ultra' as QualityLevel, name: 'Ultra', description: 'Premium ultra-high quality output', price: '+$25' },
];

export function StyleSelector({
  selectedStyle,
  selectedSize,
  detailLevel,
  qualityLevel,
  customization,
  onStyleChange,
  onSizeChange,
  onDetailLevelChange,
  onQualityLevelChange,
  onCustomizationChange,
}: StyleSelectorProps) {
  const [selectedTab, setSelectedTab] = useState<'style' | 'size' | 'details' | 'quality' | 'custom'>('style');

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-muted p-1">
        <Button
          variant={selectedTab === 'style' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setSelectedTab('style')}
          className="flex-1"
        >
          Style
        </Button>
        <Button
          variant={selectedTab === 'size' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setSelectedTab('size')}
          className="flex-1"
        >
          Size
        </Button>
        <Button
          variant={selectedTab === 'details' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setSelectedTab('details')}
          className="flex-1"
        >
          Details
        </Button>
        <Button
          variant={selectedTab === 'quality' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setSelectedTab('quality')}
          className="flex-1"
        >
          Quality
        </Button>
        <Button
          variant={selectedTab === 'custom' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setSelectedTab('custom')}
          className="flex-1"
        >
          Custom
        </Button>
      </div>

      {/* Style Selection */}
      {selectedTab === 'style' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Choose Your Style</h3>
            <p className="text-sm text-muted-foreground">
              Select the artistic style for your plushie transformation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {styleOptions.map((style) => {
              const IconComponent = style.icon;
              return (
                <Card
                  key={style.id}
                  className={cn(
                    "cursor-pointer transition-all hover:shadow-md",
                    selectedStyle === style.id
                      ? "ring-2 ring-primary shadow-md"
                      : "hover:ring-1 hover:ring-primary/50"
                  )}
                  onClick={() => onStyleChange(style.id)}
                >
                  <div className="p-4 space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        selectedStyle === style.id ? "bg-primary text-primary-foreground" : "bg-muted"
                      )}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{style.name}</h4>
                      </div>
                      {selectedStyle === style.id && (
                        <Badge variant="default" className="text-xs">Selected</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {style.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {selectedTab === 'size' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Plushie Size</h3>
            <p className="text-sm text-muted-foreground">
              Choose the size for your plushie (final product size)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sizeOptions.map((size) => (
              <Card
                key={size.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  selectedSize === size.id
                    ? "ring-2 ring-primary shadow-md"
                    : "hover:ring-1 hover:ring-primary/50"
                )}
                onClick={() => onSizeChange(size.id)}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{size.name}</h4>
                      <p className="text-sm text-muted-foreground">{size.description}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={size.price === '+$0' ? 'secondary' : 'default'}>
                        {size.price}
                      </Badge>
                    </div>
                  </div>
                  {selectedSize === size.id && (
                    <div className="mt-3">
                      <Badge variant="default" className="text-xs">Selected</Badge>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Detail Level Selection */}
      {selectedTab === 'details' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Detail Level</h3>
            <p className="text-sm text-muted-foreground">
              How detailed should your plushie be?
            </p>
          </div>
          <div className="space-y-3">
            {detailOptions.map((detail) => (
              <Card
                key={detail.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  detailLevel === detail.id
                    ? "ring-2 ring-primary shadow-md"
                    : "hover:ring-1 hover:ring-primary/50"
                )}
                onClick={() => onDetailLevelChange(detail.id)}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{detail.name}</h4>
                      <p className="text-sm text-muted-foreground">{detail.description}</p>
                    </div>
                    <Badge variant={detail.price === '+$0' ? 'secondary' : 'default'}>
                      {detail.price}
                    </Badge>
                  </div>
                  {detailLevel === detail.id && (
                    <div className="mt-3">
                      <Badge variant="default" className="text-xs">Selected</Badge>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Quality Level Selection */}
      {selectedTab === 'quality' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Output Quality</h3>
            <p className="text-sm text-muted-foreground">
              Choose the quality level for your generated image
            </p>
          </div>
          <div className="space-y-3">
            {qualityOptions.map((quality) => (
              <Card
                key={quality.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  qualityLevel === quality.id
                    ? "ring-2 ring-primary shadow-md"
                    : "hover:ring-1 hover:ring-primary/50"
                )}
                onClick={() => onQualityLevelChange(quality.id)}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{quality.name}</h4>
                      <p className="text-sm text-muted-foreground">{quality.description}</p>
                    </div>
                    {quality.price && (
                      <Badge variant="default">{quality.price}</Badge>
                    )}
                  </div>
                  {qualityLevel === quality.id && (
                    <div className="mt-3">
                      <Badge variant="default" className="text-xs">Selected</Badge>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Customization Options */}
      {selectedTab === 'custom' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Customization Options</h3>
            <p className="text-sm text-muted-foreground">
              Fine-tune your plushie generation settings
            </p>
          </div>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Background Removal</h4>
                  <p className="text-sm text-muted-foreground">
                    Remove background from the original image
                  </p>
                </div>
                <Button
                  variant={customization.backgroundRemoval ? "default" : "outline"}
                  size="sm"
                  onClick={() => onCustomizationChange({
                    ...customization,
                    backgroundRemoval: !customization.backgroundRemoval
                  })}
                >
                  {customization.backgroundRemoval ? "Enabled" : "Disabled"}
                </Button>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Add Accessories</h4>
                  <p className="text-sm text-muted-foreground">
                    Include cute accessories and props
                  </p>
                </div>
                <Button
                  variant={customization.addAccessories ? "default" : "outline"}
                  size="sm"
                  onClick={() => onCustomizationChange({
                    ...customization,
                    addAccessories: !customization.addAccessories
                  })}
                >
                  {customization.addAccessories ? "Enabled" : "Disabled"}
                </Button>
              </div>
            </Card>

            <Card className="p-4">
              <div>
                <h4 className="font-medium mb-3">Clothing Style</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['casual', 'formal', 'traditional', 'fantasy', 'sportswear', 'none'].map((style) => (
                    <Button
                      key={style}
                      variant={customization.clothingStyle === style ? "default" : "outline"}
                      size="sm"
                      onClick={() => onCustomizationChange({
                        ...customization,
                        clothingStyle: style as any
                      })}
                      className="capitalize"
                    >
                      {style === 'none' ? 'No Clothing' : style}
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}