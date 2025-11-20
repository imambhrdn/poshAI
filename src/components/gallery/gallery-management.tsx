"use client";

import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox as UICheckbox } from '@/components/ui/checkbox';
import {
  Trash2,
  Download,
  Archive,
  ArchiveRestore,
  Share2,
  FolderPlus,
  MoreHorizontal,
  Heart,
  Filter,
  SortAsc,
  X,
  Check,
  RefreshCw,
  Copy
} from 'lucide-react';
import { PlushieGeneration, GenerationStatus, PlushieStyle } from '@/types/plushie';

// First, let me add the checkbox component if it doesn't exist
interface LocalCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const LocalCheckbox = React.forwardRef<HTMLInputElement, LocalCheckboxProps>(
  ({ checked, onCheckedChange, ...props }, ref) => {
    return (
      <input
        type="checkbox"
        ref={ref}
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        {...props}
      />
    );
  }
);
LocalCheckbox.displayName = "LocalCheckbox";

interface GalleryManagementProps {
  generations: PlushieGeneration[];
  selectedIds: Set<string>;
  onSelectionChange: (selectedIds: Set<string>) => void;
  onDelete: (ids: string[]) => Promise<void>;
  onArchive: (ids: string[], archive: boolean) => Promise<void>;
  onDownload: (ids: string[]) => Promise<void>;
  onShare: (ids: string[]) => Promise<void>;
  onAddToFavorites: (ids: string[]) => Promise<void>;
  onCreateCollection: (name: string, ids: string[]) => Promise<void>;
  className?: string;
}

export function GalleryManagement({
  generations,
  selectedIds,
  onSelectionChange,
  onDelete,
  onArchive,
  onDownload,
  onShare,
  onAddToFavorites,
  onCreateCollection,
  className
}: GalleryManagementProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isCollectionDialogOpen, setIsCollectionDialogOpen] = useState(false);
  const [collectionName, setCollectionName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedCount = selectedIds.size;
  const totalCount = generations.length;
  const isAllSelected = selectedCount === totalCount && totalCount > 0;
  const isSomeSelected = selectedCount > 0 && selectedCount < totalCount;

  const handleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      const allIds = new Set(generations.map(g => g.id));
      onSelectionChange(allIds);
    } else {
      onSelectionChange(new Set());
    }
  }, [generations, onSelectionChange]);

  const handleSelectOne = useCallback((id: string, checked: boolean) => {
    const newSelection = new Set(selectedIds);
    if (checked) {
      newSelection.add(id);
    } else {
      newSelection.delete(id);
    }
    onSelectionChange(newSelection);
  }, [selectedIds, onSelectionChange]);

  const handleDelete = useCallback(async () => {
    if (selectedCount === 0) return;

    setIsProcessing(true);
    try {
      await onDelete(Array.from(selectedIds));
      onSelectionChange(new Set());
      setIsDeleteDialogOpen(false);
    } catch (error) {
      console.error('Failed to delete items:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedIds, onDelete, onSelectionChange]);

  const handleArchive = useCallback(async (archive: boolean) => {
    if (selectedCount === 0) return;

    setIsProcessing(true);
    try {
      await onArchive(Array.from(selectedIds), archive);
      onSelectionChange(new Set());
    } catch (error) {
      console.error('Failed to archive items:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedIds, onArchive, onSelectionChange]);

  const handleDownload = useCallback(async () => {
    if (selectedCount === 0) return;

    setIsProcessing(true);
    try {
      await onDownload(Array.from(selectedIds));
    } catch (error) {
      console.error('Failed to download items:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedIds, onDownload]);

  const handleShare = useCallback(async () => {
    if (selectedCount === 0) return;

    setIsProcessing(true);
    try {
      await onShare(Array.from(selectedIds));
    } catch (error) {
      console.error('Failed to share items:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedIds, onShare]);

  const handleAddToFavorites = useCallback(async () => {
    if (selectedCount === 0) return;

    setIsProcessing(true);
    try {
      await onAddToFavorites(Array.from(selectedIds));
    } catch (error) {
      console.error('Failed to add to favorites:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedIds, onAddToFavorites]);

  const handleCreateCollection = useCallback(async () => {
    if (selectedCount === 0 || !collectionName.trim()) return;

    setIsProcessing(true);
    try {
      await onCreateCollection(collectionName.trim(), Array.from(selectedIds));
      onSelectionChange(new Set());
      setCollectionName('');
      setIsCollectionDialogOpen(false);
    } catch (error) {
      console.error('Failed to create collection:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedCount, collectionName, onCreateCollection, onSelectionChange]);

  const getSelectedStatus = useCallback(() => {
    if (selectedCount === 0) return null;

    const selectedGenerations = generations.filter(g => selectedIds.has(g.id));
    const statuses = new Set(selectedGenerations.map(g => g.status));
    const styles = new Set(selectedGenerations.map(g => g.style));

    return {
      statuses: Array.from(statuses) as GenerationStatus[],
      styles: Array.from(styles) as PlushieStyle[],
      count: selectedCount,
      totalSize: selectedGenerations.reduce((sum, g) => sum + g.metadata.fileSize, 0)
    };
  }, [selectedCount, generations, selectedIds]);

  const selectedInfo = getSelectedStatus();
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Selection Controls */}
      {selectedCount > 0 && (
        <div className="bg-muted/50 border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Checkbox
                id="select-all"
                checked={isAllSelected}
                onCheckedChange={handleSelectAll}
                ref={(input) => {
                  if (input && 'indeterminate' in input) {
                    input.indeterminate = isSomeSelected;
                  }
                }}
              />
              <label htmlFor="select-all" className="text-sm font-medium">
                {isAllSelected ? 'All selected' : `${selectedCount} of ${totalCount} selected`}
              </label>
              {selectedInfo && (
                <div className="text-sm text-muted-foreground">
                  {formatFileSize(selectedInfo.totalSize)}
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelectionChange(new Set())}
            >
              <X className="h-4 w-4 mr-2" />
              Clear Selection
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={isProcessing}
            >
              <Download className="h-4 w-4 mr-2" />
              Download ({selectedCount})
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              disabled={isProcessing}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share ({selectedCount})
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleArchive(true)}
              disabled={isProcessing}
            >
              <Archive className="h-4 w-4 mr-2" />
              Archive ({selectedCount})
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleAddToFavorites}
              disabled={isProcessing}
            >
              <Heart className="h-4 w-4 mr-2" />
              Favorite ({selectedCount})
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCollectionDialogOpen(true)}
              disabled={isProcessing}
            >
              <FolderPlus className="h-4 w-4 mr-2" />
              New Collection ({selectedCount})
            </Button>

            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={isProcessing}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete ({selectedCount})
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete {selectedCount} items?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the selected
                    generations and all associated data.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>
                    Delete {selectedCount} items
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          {/* Selection Summary */}
          {selectedInfo && (
            <div className="mt-3 text-sm text-muted-foreground">
              <div className="flex flex-wrap gap-1">
                <span>Selected:</span>
                {selectedInfo.statuses.map(status => (
                  <Badge key={status} variant="secondary" className="text-xs">
                    {status}
                  </Badge>
                ))}
                {selectedInfo.styles.map(style => (
                  <Badge key={style} variant="outline" className="text-xs">
                    {style.replace('-', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Collection Creation Dialog */}
      <Dialog open={isCollectionDialogOpen} onOpenChange={setIsCollectionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Collection</DialogTitle>
            <DialogDescription>
              Create a new collection with {selectedCount} selected item{selectedCount !== 1 ? 's' : ''}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label htmlFor="collection-name" className="text-sm font-medium">
                Collection Name
              </label>
              <input
                id="collection-name"
                type="text"
                value={collectionName}
                onChange={(e) => setCollectionName(e.target.value)}
                placeholder="Enter collection name..."
                className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                maxLength={100}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCollectionDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateCollection}
              disabled={!collectionName.trim() || isProcessing}
            >
              Create Collection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Export additional utility components for gallery management
export { Checkbox as LocalCheckbox };

// Batch operations helper component
interface BatchOperationsProps {
  generations: PlushieGeneration[];
  selectedIds: Set<string>;
  onBatchAction: (action: string, ids: string[]) => Promise<void>;
  disabled?: boolean;
}

export function BatchOperations({
  generations,
  selectedIds,
  onBatchAction,
  disabled = false
}: BatchOperationsProps) {
  const selectedCount = selectedIds.size;

  if (selectedCount === 0) return null;

  const handleBatchAction = async (action: string) => {
    if (selectedCount === 0) return;
    await onBatchAction(action, Array.from(selectedIds));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" disabled={disabled}>
          <MoreHorizontal className="h-4 w-4 mr-2" />
          Batch Actions ({selectedCount})
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => handleBatchAction('export')}>
          <Download className="h-4 w-4 mr-2" />
          Export to ZIP
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBatchAction('regenerate')}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Regenerate All
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBatchAction('change-style')}>
          <Filter className="h-4 w-4 mr-2" />
          Change Style
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBatchAction('duplicate')}>
          <Copy className="h-4 w-4 mr-2" />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleBatchAction('restore')}>
          <ArchiveRestore className="h-4 w-4 mr-2" />
          Restore from Archive
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleBatchAction('delete')}
          className="text-destructive"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete All
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}