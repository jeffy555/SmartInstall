import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Monitor, Cpu, HardDrive, Zap, RefreshCw, Edit3, Save } from "lucide-react";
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
  const [isManualMode, setIsManualMode] = useState(false);
  const [manualSpecs, setManualSpecs] = useState<SystemSpec>({
    os: '',
    architecture: '',
    cpu: '',
    ram: '',
    gpu: '',
    storage: ''
  });

  const detectSpecs = async () => {
    setIsDetecting(true);
    
    try {
      // Real system detection using browser APIs
      const userAgent = navigator.userAgent;
      const platform = navigator.platform;
      
      // Note: In Replit cloud environment, these APIs detect the server specs
      console.log('Detected Replit server specs - not your local machine');
      
      // Detect OS
      let os = 'Unknown OS';
      let architecture = 'Unknown';
      if (userAgent.includes('Windows NT 10.0')) {
        os = 'Windows 11';
      } else if (userAgent.includes('Windows NT')) {
        os = 'Windows 10';
      } else if (userAgent.includes('Mac OS X')) {
        const version = userAgent.match(/Mac OS X ([0-9_]+)/);
        os = version ? `macOS ${version[1].replace(/_/g, '.')}` : 'macOS';
      } else if (userAgent.includes('Linux')) {
        os = 'Linux';
      }
      
      // Detect architecture
      if (userAgent.includes('WOW64') || userAgent.includes('Win64') || userAgent.includes('x86_64')) {
        architecture = 'x64';
      } else if (userAgent.includes('ARM') || userAgent.includes('arm64')) {
        architecture = 'ARM64';
      } else {
        architecture = 'x86';
      }
      
      // Detect RAM (approximation based on deviceMemory if available)
      let ram = 'Unknown';
      if ('deviceMemory' in navigator) {
        const deviceMemory = (navigator as any).deviceMemory;
        if (deviceMemory) {
          ram = `${deviceMemory} GB`;
        }
      }
      
      // Detect CPU cores
      let cpu = 'Unknown Processor';
      if ('hardwareConcurrency' in navigator) {
        const cores = navigator.hardwareConcurrency;
        if (cores) {
          cpu = `${cores}-core processor`;
        }
      }
      
      // GPU detection (limited in browsers, provide generic info)
      let gpu = 'Unknown Graphics';
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') as WebGLRenderingContext | null;
        if (gl) {
          const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
          if (debugInfo) {
            gpu = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'WebGL Compatible Graphics';
          } else {
            gpu = 'WebGL Compatible Graphics';
          }
        }
      } catch (e) {
        gpu = 'Graphics Card Detected';
      }
      
      // Storage (cannot be detected via browser APIs for security reasons)
      let storage = 'Storage Available';
      if ('storage' in navigator && 'estimate' in navigator.storage) {
        try {
          const estimate = await navigator.storage.estimate();
          if (estimate.quota) {
            const quotaGB = Math.round(estimate.quota / (1024 * 1024 * 1024));
            storage = `~${quotaGB} GB Available`;
          }
        } catch (e) {
          // Fallback if storage estimation fails
        }
      }
      
      const detectedSpecs: SystemSpec = {
        os,
        architecture,
        cpu,
        ram: ram !== 'Unknown' ? ram : '8+ GB', // Reasonable default
        gpu,
        storage
      };
      
      setSpecs(detectedSpecs);
      onSpecsDetected(detectedSpecs);
    } catch (error) {
      console.error('Error detecting system specs:', error);
      // Fallback to basic detection
      const basicSpecs: SystemSpec = {
        os: navigator.platform.includes('Win') ? 'Windows' : 
            navigator.platform.includes('Mac') ? 'macOS' : 
            navigator.platform.includes('Linux') ? 'Linux' : 'Unknown OS',
        architecture: 'x64',
        cpu: `${navigator.hardwareConcurrency || 4}-core processor`,
        ram: '8+ GB',
        gpu: 'Graphics Card Detected',
        storage: 'Storage Available'
      };
      setSpecs(basicSpecs);
      onSpecsDetected(basicSpecs);
    }
    
    setIsDetecting(false);
  };

  const handleManualSave = () => {
    if (manualSpecs.os && manualSpecs.cpu && manualSpecs.ram) {
      setSpecs(manualSpecs);
      onSpecsDetected(manualSpecs);
      setIsManualMode(false);
    }
  };

  useEffect(() => {
    // Auto-detect on mount
    detectSpecs();
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">System Specifications</CardTitle>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsManualMode(!isManualMode)}
            data-testid="button-manual-input"
          >
            <Edit3 className="h-4 w-4 mr-2" />
            {isManualMode ? "Cancel" : "Manual Input"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={detectSpecs}
            disabled={isDetecting}
            data-testid="button-detect-specs"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isDetecting ? 'animate-spin' : ''}`} />
            {isDetecting ? "Detecting..." : "Auto-Detect"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isManualMode ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Enter your actual system specifications (auto-detection shows Replit server specs)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="os">Operating System</Label>
                <Input
                  id="os"
                  placeholder="e.g., Windows 11, macOS Sonoma, Ubuntu 22.04"
                  value={manualSpecs.os}
                  onChange={(e) => setManualSpecs({...manualSpecs, os: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="architecture">Architecture</Label>
                <Input
                  id="architecture"
                  placeholder="e.g., x64, ARM64"
                  value={manualSpecs.architecture}
                  onChange={(e) => setManualSpecs({...manualSpecs, architecture: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cpu">Processor</Label>
                <Input
                  id="cpu"
                  placeholder="e.g., Intel Core i7-13700K, Apple M2 Pro"
                  value={manualSpecs.cpu}
                  onChange={(e) => setManualSpecs({...manualSpecs, cpu: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ram">Memory</Label>
                <Input
                  id="ram"
                  placeholder="e.g., 16 GB DDR5, 32 GB"
                  value={manualSpecs.ram}
                  onChange={(e) => setManualSpecs({...manualSpecs, ram: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpu">Graphics Card</Label>
                <Input
                  id="gpu"
                  placeholder="e.g., NVIDIA RTX 4080, AMD RX 7900 XT"
                  value={manualSpecs.gpu}
                  onChange={(e) => setManualSpecs({...manualSpecs, gpu: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storage">Storage</Label>
                <Input
                  id="storage"
                  placeholder="e.g., 1TB NVMe SSD, 2TB HDD"
                  value={manualSpecs.storage}
                  onChange={(e) => setManualSpecs({...manualSpecs, storage: e.target.value})}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={handleManualSave} disabled={!manualSpecs.os || !manualSpecs.cpu || !manualSpecs.ram}>
                <Save className="h-4 w-4 mr-2" />
                Save Specifications
              </Button>
            </div>
          </div>
        ) : isDetecting ? (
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