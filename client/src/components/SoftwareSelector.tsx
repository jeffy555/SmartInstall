import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, X, Download } from "lucide-react";
import { useState, useEffect } from "react";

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

interface SoftwareSelectorProps {
  onSelectionChange: (selected: SoftwareItem[]) => void;
}

// Mock software catalog - in real app would come from API
const SOFTWARE_CATALOG: SoftwareItem[] = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Development',
    description: 'Lightweight code editor with IntelliSense and debugging',
    versions: ['1.85.0', '1.84.2', '1.83.1'],
    recommendedVersion: '1.85.0',
    size: '92 MB',
    selected: false
  },
  {
    id: 'steam',
    name: 'Steam',
    category: 'Gaming',
    description: 'Digital distribution platform for games',
    versions: ['3.5.7', '3.5.6', '3.5.5'],
    recommendedVersion: '3.5.7',
    size: '156 MB',
    selected: false
  },
  {
    id: 'chrome',
    name: 'Google Chrome',
    category: 'Browser',
    description: 'Fast, secure web browser',
    versions: ['120.0.6099', '119.0.6045', '118.0.5993'],
    recommendedVersion: '120.0.6099',
    size: '89 MB',
    selected: false
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Development',
    description: 'JavaScript runtime built on Chrome\'s V8 engine',
    versions: ['20.10.0', '18.19.0', '16.20.2'],
    recommendedVersion: '20.10.0',
    size: '31 MB',
    selected: false
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Communication',
    description: 'Voice, video and text communication service',
    versions: ['1.0.9012', '1.0.9011', '1.0.9010'],
    recommendedVersion: '1.0.9012',
    size: '127 MB',
    selected: false
  }
];

const CATEGORIES = ['All', 'Development', 'Gaming', 'Browser', 'Communication'];

export default function SoftwareSelector({ onSelectionChange }: SoftwareSelectorProps) {
  const [software, setSoftware] = useState<SoftwareItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  const handleSelectionToggle = (id: string) => {
    setSoftware(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          const newItem = { 
            ...item, 
            selected: !item.selected,
            selectedVersion: !item.selected ? item.recommendedVersion : undefined
          };
          return newItem;
        }
        return item;
      });
      
      const selected = updated.filter(item => item.selected);
      onSelectionChange(selected);
      return updated;
    });
  };

  const handleVersionChange = (id: string, version: string) => {
    setSoftware(prev => {
      const updated = prev.map(item => {
        if (item.id === id) {
          return { ...item, selectedVersion: version };
        }
        return item;
      });
      
      const selected = updated.filter(item => item.selected);
      onSelectionChange(selected);
      return updated;
    });
  };

  const filteredSoftware = software.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Load software catalog from API
  useEffect(() => {
    const loadSoftware = async () => {
      try {
        const response = await fetch('/api/software');
        const data = await response.json();
        setSoftware(data.map((item: any) => ({ ...item, selected: false })));
      } catch (error) {
        console.error('Failed to load software catalog:', error);
        // Fallback to local catalog if API fails
        setSoftware(SOFTWARE_CATALOG);
      } finally {
        setIsLoading(false);
      }
    };

    loadSoftware();
  }, []);

  const selectedCount = software.filter(s => s.selected).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Software Selection</span>
          {selectedCount > 0 && (
            <Badge variant="secondary" data-testid="badge-selected-count">
              {selectedCount} selected
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search software..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-software"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48" data-testid="select-category">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Software List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="border rounded-md p-4 animate-pulse">
                  <div className="flex items-start gap-3">
                    <div className="w-4 h-4 bg-muted rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredSoftware.map(item => (
            <div key={item.id} className="border rounded-md p-4 hover-elevate" data-testid={`card-software-${item.id}`}>
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={item.selected}
                  onCheckedChange={() => handleSelectionToggle(item.id)}
                  data-testid={`checkbox-${item.id}`}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold" data-testid={`text-name-${item.id}`}>{item.name}</h4>
                    <Badge variant="outline" className="text-xs">{item.category}</Badge>
                    <Badge variant="secondary" className="text-xs font-mono">{item.size}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  
                  {item.selected && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Version:</span>
                      <Select
                        value={item.selectedVersion || item.recommendedVersion}
                        onValueChange={(version) => handleVersionChange(item.id, version)}
                      >
                        <SelectTrigger className="w-32 h-8" data-testid={`select-version-${item.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {item.versions.map(version => (
                            <SelectItem key={version} value={version}>
                              {version} {version === item.recommendedVersion && '(Recommended)'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSoftware.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No software found matching your criteria</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}