import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAIRecommendations } from "./services/openai";
import { 
  aiRecommendationRequestSchema, 
  bundleGenerationRequestSchema,
  type AIRecommendationRequest,
  type BundleGenerationRequest 
} from "@shared/schema";
import fs from 'fs/promises';
import path from 'path';

export async function registerRoutes(app: Express): Promise<Server> {
  // Software catalog routes
  app.get('/api/software', async (req, res) => {
    try {
      const { category, search } = req.query;
      let software;

      if (search && typeof search === 'string') {
        software = await storage.searchSoftware(search);
      } else if (category && typeof category === 'string') {
        software = await storage.getSoftwareByCategory(category);
      } else {
        software = await storage.getAllSoftware();
      }

      res.json(software);
    } catch (error) {
      console.error('Error fetching software:', error);
      res.status(500).json({ error: 'Failed to fetch software catalog' });
    }
  });

  app.get('/api/software/:id', async (req, res) => {
    try {
      const software = await storage.getSoftwareById(req.params.id);
      if (!software) {
        return res.status(404).json({ error: 'Software not found' });
      }
      res.json(software);
    } catch (error) {
      console.error('Error fetching software by ID:', error);
      res.status(500).json({ error: 'Failed to fetch software' });
    }
  });

  // AI recommendation routes
  app.post('/api/ai/recommendations', async (req, res) => {
    try {
      const validatedRequest = aiRecommendationRequestSchema.parse(req.body);
      const recommendations = await getAIRecommendations(validatedRequest);
      res.json(recommendations);
    } catch (error) {
      console.error('Error getting AI recommendations:', error);
      if (error instanceof Error && error.message.includes('parse')) {
        res.status(400).json({ error: 'Invalid request format' });
      } else {
        res.status(500).json({ 
          error: 'Failed to get recommendations',
          details: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
  });

  // Bundle generation routes
  app.post('/api/bundle/generate', async (req, res) => {
    try {
      const validatedRequest = bundleGenerationRequestSchema.parse(req.body);
      
      // Simulate bundle generation process
      const bundleId = `bundle_${Date.now()}`;
      const bundleName = validatedRequest.bundleName || `SmartSoft_Bundle_${bundleId}`;
      
      // Calculate total size and create manifest
      let totalSize = 0;
      const manifest = [];
      
      for (const item of validatedRequest.selectedSoftware) {
        const software = await storage.getSoftwareById(item.id);
        if (software) {
          totalSize += parseInt(software.size.replace(' MB', ''));
          manifest.push({
            id: software.id,
            name: software.name,
            version: item.selectedVersion,
            size: software.size,
            downloadUrl: software.downloadUrl,
            dependencies: software.dependencies || [],
          });
        }
      }

      // Create mock installer script content
      const installerScript = await generateInstallerScript(manifest, validatedRequest.systemSpecs);
      
      const bundleInfo = {
        id: bundleId,
        name: bundleName,
        totalSize: `${totalSize} MB`,
        itemCount: manifest.length,
        manifest,
        systemSpecs: validatedRequest.systemSpecs,
        generatedAt: new Date().toISOString(),
        downloadUrl: `/api/bundle/download/${bundleId}`,
        installerScript, // For preview purposes
      };

      res.json(bundleInfo);
    } catch (error) {
      console.error('Error generating bundle:', error);
      if (error instanceof Error && error.message.includes('parse')) {
        res.status(400).json({ error: 'Invalid request format' });
      } else {
        res.status(500).json({ 
          error: 'Failed to generate bundle',
          details: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
  });

  // Bundle download route (mock)
  app.get('/api/bundle/download/:bundleId', async (req, res) => {
    try {
      const { bundleId } = req.params;
      const filename = `SmartSoft_${bundleId}.bat`; // .bat for Windows, .sh for Linux
      
      // Simple installer script as demo
      const installerContent = `@echo off
echo SmartSoft Bundle Installer
echo Bundle ID: ${bundleId}
echo This is a demonstration installer.
echo In a real implementation, this would:
echo - Download software from verified sources
echo - Verify checksums and signatures
echo - Install with silent flags
echo - Handle dependencies automatically
echo - Create system restore points
echo Installation complete!
pause`;

      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.send(installerContent);
    } catch (error) {
      console.error('Error downloading bundle:', error);
      res.status(500).json({ error: 'Failed to download bundle' });
    }
  });

  // System detection helper route
  app.post('/api/system/detect', async (req, res) => {
    try {
      // In a real implementation, this might use system detection libraries
      // For now, we'll return the specs provided by the client
      const specs = req.body;
      
      // Add some server-side validation/enhancement
      const enhancedSpecs = {
        ...specs,
        detectedAt: new Date().toISOString(),
        compatibility: await checkSystemCompatibility(specs),
      };
      
      res.json(enhancedSpecs);
    } catch (error) {
      console.error('Error processing system detection:', error);
      res.status(500).json({ error: 'Failed to process system detection' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to generate installer script
async function generateInstallerScript(manifest: any[], systemSpecs: any): Promise<string> {
  const isWindows = systemSpecs.os.toLowerCase().includes('windows');
  
  if (isWindows) {
    return `@echo off
echo SmartSoft Bundle Installer
echo Target System: ${systemSpecs.os} ${systemSpecs.architecture}
echo.

` +
      manifest.map((item, index) => 
        `echo [${index + 1}/${manifest.length}] Installing ${item.name} v${item.version}...
REM Download and install ${item.name}
echo ${item.name} installed successfully.
echo.`
      ).join('\n') +
      `\necho All software installed successfully!
echo Bundle installation complete.
pause`;
  } else {
    return `#!/bin/bash
echo "SmartSoft Bundle Installer"
echo "Target System: ${systemSpecs.os} ${systemSpecs.architecture}"
echo

` +
      manifest.map((item, index) => 
        `echo "[${index + 1}/${manifest.length}] Installing ${item.name} v${item.version}..."
# Download and install ${item.name}
echo "${item.name} installed successfully."
echo`
      ).join('\n') +
      `\necho "All software installed successfully!"
echo "Bundle installation complete."`;
  }
}

// Helper function to check system compatibility
async function checkSystemCompatibility(specs: any): Promise<any> {
  const software = await storage.getAllSoftware();
  const compatible = [];
  const incompatible = [];
  
  for (const item of software) {
    if (item.systemRequirements) {
      const osCompatible = !item.systemRequirements.supportedOS || 
        item.systemRequirements.supportedOS.some(os => 
          specs.os.toLowerCase().includes(os.toLowerCase())
        );
      
      const archCompatible = !item.systemRequirements.architecture ||
        item.systemRequirements.architecture.some(arch =>
          specs.architecture.toLowerCase().includes(arch.toLowerCase())
        );
      
      if (osCompatible && archCompatible) {
        compatible.push(item.name);
      } else {
        incompatible.push({
          name: item.name,
          reason: !osCompatible ? 'OS not supported' : 'Architecture not supported'
        });
      }
    } else {
      compatible.push(item.name);
    }
  }
  
  return {
    compatible,
    incompatible,
    compatibilityScore: Math.round((compatible.length / (compatible.length + incompatible.length)) * 100)
  };
}
