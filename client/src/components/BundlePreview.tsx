import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Package, Download, Clock, HardDrive, X } from "lucide-react";
import { useState } from "react";

interface SoftwareItem {
  id: string;
  name: string;
  selectedVersion: string;
  size: string;
}

interface BundlePreviewProps {
  selectedSoftware: SoftwareItem[];
  onRemoveItem: (id: string) => void;
  onGenerateBundle: () => void;
  systemSpecs?: any;
}

export default function BundlePreview({ selectedSoftware, onRemoveItem, onGenerateBundle, systemSpecs }: BundlePreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setProgress(0);
    
    // Simulate bundle generation progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          onGenerateBundle();
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  // Calculate total size (mock calculation)
  const totalSizeMB = selectedSoftware.reduce((total, item) => {
    const sizeNum = parseInt(item.size.replace(' MB', ''));
    return total + sizeNum;
  }, 0);

  const estimatedTime = Math.ceil(totalSizeMB / 50); // ~50MB per minute download speed

  if (selectedSoftware.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Package className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Software Selected</h3>
          <p className="text-muted-foreground">Choose software from the selector above to create your bundle.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Bundle Preview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Bundle Stats */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-md">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary" data-testid="text-total-items">{selectedSoftware.length}</p>
            <p className="text-xs text-muted-foreground">Items</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary" data-testid="text-total-size">{totalSizeMB}MB</p>
            <p className="text-xs text-muted-foreground">Total Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary" data-testid="text-estimated-time">{estimatedTime}min</p>
            <p className="text-xs text-muted-foreground">Est. Time</p>
          </div>
        </div>

        {/* Software List */}
        <div className="space-y-2">
          {selectedSoftware.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 border rounded-md" data-testid={`bundle-item-${item.id}`}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    v{item.selectedVersion} • {item.size}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onRemoveItem(item.id)}
                className="h-8 w-8"
                data-testid={`button-remove-${item.id}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Generation Progress */}
        {isGenerating && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-accent" />
              <span className="text-sm">Generating bundle...</span>
            </div>
            <Progress value={progress} className="w-full" data-testid="progress-generation" />
            <p className="text-xs text-muted-foreground">{Math.round(progress)}% complete</p>
          </div>
        )}

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full"
          data-testid="button-generate-bundle"
        >
          {isGenerating ? (
            <>
              <Clock className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Generate Bundle
            </>
          )}
        </Button>

        <div className="text-xs text-muted-foreground text-center">
          Bundle will include silent install flags and dependency checks
        </div>
      </CardContent>
    </Card>
  );
}