"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { UploadZone } from "@/components/plushie/upload-zone";
import { StyleSelector } from "@/components/plushie/style-selector";
import { ProgressStepper } from "@/components/plushie/progress-stepper";
import {
  Upload,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Play,
  Info,
  Zap,
  Heart,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PlushieStyle, PlushieSize, DetailLevel, QualityLevel, CustomizationOptions, GenerationProgress } from "@/types/plushie";

export function UploadDemo() {
  const [demoStep, setDemoStep] = useState<'idle' | 'uploading' | 'configuring' | 'generating' | 'complete'>('idle');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<PlushieStyle>('cute-anime');
  const [selectedSize, setSelectedSize] = useState<PlushieSize>('medium');
  const [detailLevel, setDetailLevel] = useState<DetailLevel>('detailed');
  const [qualityLevel, setQualityLevel] = useState<QualityLevel>('premium');
  const [customization, setCustomization] = useState<CustomizationOptions>({
    addAccessories: false,
    clothingStyle: 'none',
    backgroundRemoval: true,
    qualityLevel: 'premium',
  });
  const [progress, setProgress] = useState(0);
  const [mockProgress, setMockProgress] = useState<GenerationProgress>({
    stage: 'uploading',
    progress: 0,
    message: 'Preparing your upload...',
  });

  const handleFileSelect = useCallback((files: File[]) => {
    if (files.length > 0) {
      setSelectedFile(files[0]);
      setDemoStep('configuring');
    }
  }, []);

  const simulateGeneration = useCallback(() => {
    const stages = [
      { stage: 'uploading' as const, message: 'Uploading your image...', duration: 2000 },
      { stage: 'analyzing' as const, message: 'AI is analyzing your image features...', duration: 3000 },
      { stage: 'processing' as const, message: 'Processing image data...', duration: 4000 },
      { stage: 'generating' as const, message: 'Creating your plushie design...', duration: 5000 },
      { stage: 'finalizing' as const, message: 'Applying final touches...', duration: 2000 },
      { stage: 'complete' as const, message: 'Your plushie is ready!', duration: 1000 },
    ];

    let currentStage = 0;
    let currentProgress = 0;

    const runStage = () => {
      if (currentStage >= stages.length) {
        setDemoStep('complete');
        setMockProgress({
          stage: 'complete',
          progress: 100,
          message: 'Your plushie is ready!',
        });
        return;
      }

      const stage = stages[currentStage];
      const stageProgress = 100 / stages.length;

      setMockProgress({
        stage: stage.stage,
        progress: Math.round(currentProgress),
        message: stage.message,
        estimatedTimeRemaining: stages.slice(currentStage).reduce((acc, s) => acc + s.duration, 0) / 1000,
      });

      const progressInterval = setInterval(() => {
        currentProgress += stageProgress / (stage.duration / 100);
        setProgress(Math.min(currentProgress, currentProgress));

        if (currentProgress >= (currentStage + 1) * stageProgress) {
          clearInterval(progressInterval);
          currentStage++;
          setTimeout(runStage, 500);
        }
      }, 100);
    };

    runStage();
  }, []);

  const startGeneration = useCallback(() => {
    setDemoStep('generating');
    simulateGeneration();
  }, [simulateGeneration]);

  const resetDemo = useCallback(() => {
    setDemoStep('idle');
    setSelectedFile(null);
    setProgress(0);
    setMockProgress({
      stage: 'uploading',
      progress: 0,
      message: 'Preparing your upload...',
    });
  }, []);

  const generateMockImageUrl = () => {
    const seed = Math.random().toString(36).substring(7);
    return `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}`;
  };

  return (
    <section id="demo" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Play className="w-4 h-4" />
              Interactive Demo
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Try It Now
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent ml-2">
                Risk-Free
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload an image and customize your plushie design. See the magic happen in real-time!
            </p>
          </div>

          {/* Demo Container */}
          <Card className="p-6 md:p-8 border-2 shadow-lg">
            {demoStep === 'idle' && (
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Start Your Plushie Journey</h3>
                    <p className="text-muted-foreground">
                      Upload any image to begin. Try a photo of yourself, a pet, or your favorite character!
                    </p>
                  </div>
                </div>

                <UploadZone
                  onFilesSelected={handleFileSelect}
                  maxFiles={1}
                  maxSize={10}
                  className="min-h-[200px]"
                />

                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    <span>This is a demo - no actual processing occurs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span>Max file size: 10MB</span>
                  </div>
                </div>
              </div>
            )}

            {demoStep === 'configuring' && selectedFile && (
              <div className="space-y-8">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold">Customize Your Plushie</h3>
                  <p className="text-muted-foreground">
                    Choose the style, size, and details for your plushie design
                  </p>
                  <Badge variant="secondary" className="gap-1">
                    <Star className="w-3 h-3" />
                    Selected: {selectedFile.name}
                  </Badge>
                </div>

                <div className="border-t pt-6">
                  <StyleSelector
                    selectedStyle={selectedStyle}
                    selectedSize={selectedSize}
                    detailLevel={detailLevel}
                    qualityLevel={qualityLevel}
                    customization={customization}
                    onStyleChange={setSelectedStyle}
                    onSizeChange={setSelectedSize}
                    onDetailLevelChange={setDetailLevel}
                    onQualityLevelChange={setQualityLevel}
                    onCustomizationChange={setCustomization}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={startGeneration}
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Plushie
                  </Button>
                  <Button
                    variant="outline"
                    onClick={resetDemo}
                    size="lg"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Change Image
                  </Button>
                </div>
              </div>
            )}

            {demoStep === 'generating' && (
              <div className="space-y-8">
                <ProgressStepper
                  progress={mockProgress}
                  onCancel={resetDemo}
                />
              </div>
            )}

            {demoStep === 'complete' && (
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      Your Plushie is Ready!
                      <Heart className="w-6 h-6 inline ml-2 text-pink-500" />
                    </h3>
                    <p className="text-muted-foreground">
                      Here&apos;s your custom {selectedStyle} plushie design
                    </p>
                  </div>
                </div>

                {/* Result Preview */}
                <div className="grid md:grid-cols-2 gap-6 py-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Original</h4>
                    <div className="aspect-square rounded-lg bg-muted border-2 border-dashed flex items-center justify-center">
                      <div className="text-center p-4">
                        <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">{selectedFile?.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : ''}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Your Plushie</h4>
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 border-2 flex items-center justify-center overflow-hidden">
                      <img
                        src={generateMockImageUrl()}
                        alt="Generated plushie"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Design
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share Result
                  </Button>
                  <Button variant="outline" onClick={resetDemo} size="lg">
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Try Another
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Demo disclaimer */}
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <div>
              <Badge variant="secondary" className="gap-1">
                <Info className="w-3 h-3" />
                Demo Mode
              </Badge>
            </div>
            <p>This is a simulated demonstration. In the live version, actual AI processing will generate your custom plushie design.</p>
          </div>
        </div>
      </div>
    </section>
  );
}