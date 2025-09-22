import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SystemSpecs from "@/components/SystemSpecs";
import SoftwareSelector from "@/components/SoftwareSelector";
import AIChat from "@/components/AIChat";
import BundlePreview from "@/components/BundlePreview";
import ThemeToggle from "@/components/ThemeToggle";
import { Bot, Package, Cpu, Sparkles } from "lucide-react";

interface SoftwareItem {
  id: string;
  name: string;
  category: string;
  description: string;
  versions: string[];
  recommendedVersion: string;
  size: string;
  selected: boolean;
  selectedVersion?: string;
}

interface SystemSpec {
  os: string;
  architecture: string;
  cpu: string;
  ram: string;
  gpu: string;
  storage: string;
}

export default function Home() {
  const [selectedSoftware, setSelectedSoftware] = useState<SoftwareItem[]>([]);
  const [systemSpecs, setSystemSpecs] = useState<SystemSpec | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  const handleSoftwareSelection = (software: SoftwareItem[]) => {
    setSelectedSoftware(software);
  };

  const handleSpecsDetected = (specs: SystemSpec) => {
    setSystemSpecs(specs);
  };

  const handleAISuggestions = (suggestions: string[]) => {
    console.log('AI suggested software:', suggestions);
    // In a real app, this would auto-select the suggested software
    // Don't auto-switch tabs - let users see the AI response first
    // setActiveTab("software");
  };

  const handleRemoveItem = (id: string) => {
    setSelectedSoftware(prev => prev.filter(item => item.id !== id));
  };

  const handleGenerateBundle = () => {
    console.log('Bundle generation complete!');
    // In real app, would trigger download or show success message
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Package className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold" data-testid="text-app-title">
                  SmartSoft
                </h1>
                <p className="text-xs text-muted-foreground">Intelligent Software Bundler</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="gap-2">
                <Sparkles className="h-3 w-3" />
                AI Powered
              </Badge>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Interface */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" data-testid="tab-overview">
                  <Cpu className="h-4 w-4 mr-2" />
                  System
                </TabsTrigger>
                <TabsTrigger value="software" data-testid="tab-software">
                  <Package className="h-4 w-4 mr-2" />
                  Software
                </TabsTrigger>
                <TabsTrigger value="ai-chat" data-testid="tab-ai-chat">
                  <Bot className="h-4 w-4 mr-2" />
                  AI Assistant
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <SystemSpecs onSpecsDetected={handleSpecsDetected} />
                
                <Card>
                  <CardHeader>
                    <CardTitle>Welcome to SmartSoft</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      SmartSoft analyzes your system specifications and helps you create unified software bundles. 
                      Get started by exploring the available software or chatting with our AI assistant for personalized recommendations.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 border rounded-md">
                        <Cpu className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h3 className="font-semibold mb-1">System Analysis</h3>
                        <p className="text-xs text-muted-foreground">Automatic hardware detection and compatibility checking</p>
                      </div>
                      <div className="text-center p-4 border rounded-md">
                        <Bot className="h-8 w-8 mx-auto mb-2 text-accent" />
                        <h3 className="font-semibold mb-1">AI Recommendations</h3>
                        <p className="text-xs text-muted-foreground">Get personalized software suggestions based on your goals</p>
                      </div>
                      <div className="text-center p-4 border rounded-md">
                        <Package className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h3 className="font-semibold mb-1">Bundle Generation</h3>
                        <p className="text-xs text-muted-foreground">Create unified installers with dependency management</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="software" className="space-y-6">
                <SoftwareSelector onSelectionChange={handleSoftwareSelection} />
              </TabsContent>
              
              <TabsContent value="ai-chat" className="space-y-6">
                <AIChat 
                  onSoftwareSuggestions={handleAISuggestions} 
                  systemSpecs={systemSpecs || undefined}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Bundle Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <BundlePreview 
                selectedSoftware={selectedSoftware.map(s => ({
                  id: s.id,
                  name: s.name,
                  selectedVersion: s.selectedVersion || s.recommendedVersion,
                  size: s.size
                }))}
                onRemoveItem={handleRemoveItem}
                onGenerateBundle={handleGenerateBundle}
                systemSpecs={systemSpecs}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}