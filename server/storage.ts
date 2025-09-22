import { type User, type InsertUser, type SoftwareItem } from "@shared/schema";
import { randomUUID } from "crypto";

// Software catalog with comprehensive data
const SOFTWARE_CATALOG: SoftwareItem[] = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Development',
    description: 'Lightweight code editor with IntelliSense, debugging and Git integration',
    versions: ['1.85.2', '1.85.1', '1.85.0', '1.84.2'],
    recommendedVersion: '1.85.2',
    size: '92 MB',
    downloadUrl: 'https://code.visualstudio.com/download',
    dependencies: [],
    systemRequirements: {
      minRam: '1 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64', 'arm64'],
    },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Development',
    description: 'JavaScript runtime built on Chrome\'s V8 JavaScript engine',
    versions: ['20.10.0', '20.9.0', '18.19.0', '18.18.2'],
    recommendedVersion: '20.10.0',
    size: '31 MB',
    downloadUrl: 'https://nodejs.org/en/download/',
    dependencies: [],
    systemRequirements: {
      minRam: '512 MB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64', 'arm64'],
    },
  },
  {
    id: 'chrome',
    name: 'Google Chrome',
    category: 'Browser',
    description: 'Fast, secure, and customizable web browser',
    versions: ['120.0.6099.129', '120.0.6099.109', '119.0.6045.199'],
    recommendedVersion: '120.0.6099.129',
    size: '89 MB',
    downloadUrl: 'https://www.google.com/chrome/',
    dependencies: [],
    systemRequirements: {
      minRam: '2 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Development',
    description: 'Distributed version control system for tracking changes',
    versions: ['2.43.0', '2.42.1', '2.42.0', '2.41.0'],
    recommendedVersion: '2.43.0',
    size: '45 MB',
    downloadUrl: 'https://git-scm.com/downloads',
    dependencies: [],
    systemRequirements: {
      minRam: '256 MB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64', 'arm64'],
    },
  },
  {
    id: 'steam',
    name: 'Steam',
    category: 'Gaming',
    description: 'Digital distribution platform for PC games',
    versions: ['3.5.7', '3.5.6', '3.5.5'],
    recommendedVersion: '3.5.7',
    size: '156 MB',
    downloadUrl: 'https://store.steampowered.com/about/',
    dependencies: [],
    systemRequirements: {
      minRam: '1 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Communication',
    description: 'Voice, video, and text communication service for communities',
    versions: ['1.0.9012', '1.0.9011', '1.0.9010'],
    recommendedVersion: '1.0.9012',
    size: '127 MB',
    downloadUrl: 'https://discord.com/download',
    dependencies: [],
    systemRequirements: {
      minRam: '1 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'unity-hub',
    name: 'Unity Hub',
    category: 'Development',
    description: 'Management tool for Unity installations and projects',
    versions: ['3.6.1', '3.6.0', '3.5.2'],
    recommendedVersion: '3.6.1',
    size: '178 MB',
    downloadUrl: 'https://unity3d.com/get-unity/download',
    dependencies: [],
    systemRequirements: {
      minRam: '4 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'blender',
    name: 'Blender',
    category: 'Graphics',
    description: 'Free and open-source 3D creation suite',
    versions: ['4.0.2', '4.0.1', '4.0.0', '3.6.5'],
    recommendedVersion: '4.0.2',
    size: '215 MB',
    downloadUrl: 'https://www.blender.org/download/',
    dependencies: [],
    systemRequirements: {
      minRam: '8 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'obs-studio',
    name: 'OBS Studio',
    category: 'Audio/Video',
    description: 'Free and open-source streaming and recording software',
    versions: ['30.0.2', '30.0.0', '29.1.3'],
    recommendedVersion: '30.0.2',
    size: '134 MB',
    downloadUrl: 'https://obsproject.com/download',
    dependencies: [],
    systemRequirements: {
      minRam: '4 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
  {
    id: 'gimp',
    name: 'GIMP',
    category: 'Graphics',
    description: 'Free and open-source image editor',
    versions: ['2.10.36', '2.10.34', '2.10.32'],
    recommendedVersion: '2.10.36',
    size: '298 MB',
    downloadUrl: 'https://www.gimp.org/downloads/',
    dependencies: [],
    systemRequirements: {
      minRam: '1 GB',
      supportedOS: ['Windows', 'macOS', 'Linux'],
      architecture: ['x64'],
    },
  },
];

export interface IStorage {
  // User management (optional)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Software catalog
  getAllSoftware(): Promise<SoftwareItem[]>;
  getSoftwareById(id: string): Promise<SoftwareItem | undefined>;
  getSoftwareByName(name: string): Promise<SoftwareItem | undefined>;
  getSoftwareByCategory(category: string): Promise<SoftwareItem[]>;
  searchSoftware(query: string): Promise<SoftwareItem[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private software: SoftwareItem[];

  constructor() {
    this.users = new Map();
    this.software = [...SOFTWARE_CATALOG];
  }

  // User management
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Software catalog
  async getAllSoftware(): Promise<SoftwareItem[]> {
    return [...this.software];
  }

  async getSoftwareById(id: string): Promise<SoftwareItem | undefined> {
    return this.software.find(item => item.id === id);
  }

  async getSoftwareByName(name: string): Promise<SoftwareItem | undefined> {
    return this.software.find(item => 
      item.name.toLowerCase() === name.toLowerCase()
    );
  }

  async getSoftwareByCategory(category: string): Promise<SoftwareItem[]> {
    return this.software.filter(item => 
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  async searchSoftware(query: string): Promise<SoftwareItem[]> {
    const searchTerm = query.toLowerCase();
    return this.software.filter(item => 
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
    );
  }
}

export const storage = new MemStorage();
