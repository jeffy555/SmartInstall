# SmartSoft Design Guidelines

## Design Approach: Reference-Based (Productivity Tools)
Drawing inspiration from **Notion** and **Linear** for their clean, technical interfaces that handle complex workflows elegantly. The design emphasizes clarity, trust, and professional competence - essential for a system-level tool.

## Core Design Elements

### Color Palette
**Primary**: 220 85% 15% (deep navy blue) - conveys technical expertise and reliability
**Background**: 220 15% 8% (dark charcoal) for dark mode, 0 0% 98% for light mode
**Accent**: 145 65% 45% (emerald green) - represents successful operations and AI intelligence
**Text**: 220 10% 90% (light gray) on dark, 220 20% 15% on light

### Typography
- **Primary**: Inter via Google Fonts
- **Monospace**: JetBrains Mono for system specs and code
- Headers: 600 weight, body: 400 weight

### Layout System
Tailwind spacing units: **4, 6, 8, 12** for consistent rhythm
- p-4 for card padding
- gap-6 for component spacing  
- h-12 for input heights
- mb-8 for section breaks

### Component Library

**Navigation**: Top header with logo, progress indicator for multi-step flow
**Cards**: Elevated panels with subtle borders for system info, software items
**Forms**: Clean inputs with floating labels, multi-select dropdowns
**Data Display**: System specs in grid layout, software lists with version badges
**Chat Interface**: AI conversation panel with message bubbles and typing indicators
**Progress**: Step indicators, loading states for installer generation

### Key Interface Areas

1. **System Detection Dashboard**: Clean grid showing OS, CPU, RAM, GPU with icons
2. **Software Selection**: Search-driven interface with category filters and version dropdowns
3. **AI Chat Panel**: Side or bottom panel for natural language software recommendations
4. **Bundle Preview**: Summary card showing selected software with size estimates
5. **Generation Status**: Progress indicators with technical details during installer creation

### Visual Hierarchy
- Large, clear headings for each workflow step
- Subtle background variations to separate functional areas
- Strategic use of accent color for CTAs and success states
- Monospace font for technical details (versions, file sizes, paths)

The design prioritizes clarity and trust - users need confidence when installing system-level software. Clean typography, generous whitespace, and logical information architecture create a professional tool that technical users will appreciate.