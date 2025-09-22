import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Cpu, HardDrive, Zap, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

interface SystemSpec {
  os: string;
  architecture: string;
  cpu: string;
  ram: string;
  gpu: string;
  storage: string;
}

interface SystemSpecsProps {
  onSpecsDetected: (specs: SystemSpec) => void;
}

export default function SystemSpecs({ onSpecsDetected }: SystemSpecsProps) {
  const [specs, setSpecs] = useState<SystemSpec | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  const detectSpecs = async () => {
    setIsDetecting(true);
    // Simulate system detection
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock system specs - in real app would use navigator.userAgent and other APIs
    const detectedSpecs: SystemSpec = {
      os: "Windows 11 Pro",
      architecture: "x64",
      cpu: "Intel Core i7-12700K",
      ram: "32 GB DDR4",
      gpu: "NVIDIA RTX 4070",
      storage: "1TB NVMe SSD"
    };
    
    setSpecs(detectedSpecs);
    onSpecsDetected(detectedSpecs);
    setIsDetecting(false);
  };

  useEffect(() => {
    // Auto-detect on mount
    detectSpecs();
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">System Specifications</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={detectSpecs}
          disabled={isDetecting}
          data-testid="button-detect-specs"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isDetecting ? 'animate-spin' : ''}`} />
          {isDetecting ? "Detecting..." : "Refresh"}
        </Button>
      </CardHeader>
      <CardContent>
        {isDetecting ? (
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          </div>
        ) : specs ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Monitor className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium" data-testid="text-os">{specs.os}</p>
                <p className="text-xs text-muted-foreground">{specs.architecture}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Cpu className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium" data-testid="text-cpu">{specs.cpu}</p>
                <p className="text-xs text-muted-foreground">Processor</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium" data-testid="text-ram">{specs.ram}</p>
                <p className="text-xs text-muted-foreground">Memory</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <HardDrive className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium" data-testid="text-storage">{specs.storage}</p>
                <p className="text-xs text-muted-foreground">Storage</p>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 bg-accent rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-accent-foreground">GPU</span>
                </div>
                <div>
                  <p className="text-sm font-medium" data-testid="text-gpu">{specs.gpu}</p>
                  <p className="text-xs text-muted-foreground">Graphics Card</p>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}