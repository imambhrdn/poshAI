"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ProgressStage, GenerationProgress } from "@/types/plushie";
import {
  Upload,
  Brain,
  Sparkles,
  Wrench,
  CheckCircle,
  XCircle,
  Loader2
} from "lucide-react";

interface ProgressStepperProps {
  progress: GenerationProgress;
  onCancel?: () => void;
}

const stageConfig = [
  {
    stage: 'uploading' as ProgressStage,
    label: 'Uploading',
    description: 'Uploading your image to our servers',
    icon: Upload,
    estimatedTime: '5-10 seconds',
  },
  {
    stage: 'analyzing' as ProgressStage,
    label: 'Analyzing',
    description: 'AI is analyzing your image features',
    icon: Brain,
    estimatedTime: '10-15 seconds',
  },
  {
    stage: 'processing' as ProgressStage,
    label: 'Processing',
    description: 'Preparing image for transformation',
    icon: Wrench,
    estimatedTime: '15-30 seconds',
  },
  {
    stage: 'generating' as ProgressStage,
    label: 'Generating',
    description: 'Creating your custom plushie design',
    icon: Sparkles,
    estimatedTime: '30-60 seconds',
  },
  {
    stage: 'finalizing' as ProgressStage,
    label: 'Finalizing',
    description: 'Applying final touches and optimizations',
    icon: Loader2,
    estimatedTime: '5-10 seconds',
  },
  {
    stage: 'complete' as ProgressStage,
    label: 'Complete',
    description: 'Your plushie is ready!',
    icon: CheckCircle,
    estimatedTime: '',
  },
];

export function ProgressStepper({ progress, onCancel }: ProgressStepperProps) {
  const currentStageIndex = stageConfig.findIndex(config => config.stage === progress.stage);

  const getStageStatus = (stage: ProgressStage) => {
    const stageIndex = stageConfig.findIndex(config => config.stage === stage);

    if (progress.stage === 'error') {
      if (stageIndex < currentStageIndex) return 'completed';
      if (stageIndex === currentStageIndex) return 'error';
      return 'pending';
    }

    if (stageIndex < currentStageIndex) return 'completed';
    if (stageIndex === currentStageIndex) return 'active';
    return 'pending';
  };

  const getStatusIcon = (status: 'pending' | 'active' | 'completed' | 'error', icon: any) => {
    const IconComponent = icon;

    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'active':
        return <Loader2 className="w-5 h-5 text-primary animate-spin" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-destructive" />;
      case 'pending':
      default:
        return <IconComponent className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const formatTimeRemaining = (seconds?: number): string => {
    if (!seconds) return '';
    if (seconds < 60) return `~${seconds}s`;
    return `~${Math.ceil(seconds / 60)}m`;
  };

  return (
    <Card className="p-6 space-y-6">
      {/* Current Stage Header */}
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">
          {progress.stage === 'error' ? 'Generation Failed' :
           progress.stage === 'complete' ? 'Generation Complete!' :
           'Creating Your Plushie...'}
        </h3>
        <p className="text-sm text-muted-foreground">
          {progress.stage === 'error' ? progress.message :
           progress.stage === 'complete' ? 'Your plushie design is ready to view' :
           progress.message}
        </p>
        {progress.stage === 'complete' && (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="w-3 h-3 mr-1" />
            Success
          </Badge>
        )}
        {progress.stage === 'error' && (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Failed
          </Badge>
        )}
      </div>

      {/* Progress Bar */}
      {progress.stage !== 'complete' && progress.stage !== 'error' && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{progress.progress}%</span>
          </div>
          <Progress value={progress.progress} className="h-2" />
          {progress.estimatedTimeRemaining && (
            <p className="text-xs text-muted-foreground text-center">
              Estimated time remaining: {formatTimeRemaining(progress.estimatedTimeRemaining)}
            </p>
          )}
        </div>
      )}

      {/* Stage Steps */}
      <div className="space-y-4">
        {stageConfig.map((config, index) => {
          const status = getStageStatus(config.stage);
          const IconComponent = config.icon;

          return (
            <div
              key={config.stage}
              className={cn(
                "flex items-start space-x-3 p-3 rounded-lg transition-colors",
                status === 'active' && "bg-primary/5 border border-primary/20",
                status === 'completed' && "bg-green-50 dark:bg-green-950/20",
                status === 'error' && "bg-destructive/5 border border-destructive/20",
                status === 'pending' && "opacity-50"
              )}
            >
              <div className="flex-shrink-0 mt-0.5">
                {getStatusIcon(status, IconComponent)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium">{config.label}</h4>
                  {status === 'completed' && (
                    <Badge variant="secondary" className="text-xs">
                      Done
                    </Badge>
                  )}
                  {status === 'active' && (
                    <Badge variant="default" className="text-xs">
                      In Progress
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {config.description}
                </p>
                {status === 'pending' && config.estimatedTime && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Estimated: {config.estimatedTime}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      {(progress.stage === 'error') && onCancel && (
        <div className="pt-4 border-t">
          <button
            onClick={onCancel}
            className="w-full px-4 py-2 text-sm font-medium text-destructive bg-destructive/10 hover:bg-destructive/20 rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      )}

      {progress.stage !== 'complete' && progress.stage !== 'error' && onCancel && (
        <div className="pt-4 border-t">
          <button
            onClick={onCancel}
            className="w-full px-4 py-2 text-sm font-medium text-muted-foreground bg-muted hover:bg-muted/80 rounded-md transition-colors"
          >
            Cancel Generation
          </button>
        </div>
      )}
    </Card>
  );
}