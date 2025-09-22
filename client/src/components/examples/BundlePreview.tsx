import BundlePreview from '../BundlePreview';

export default function BundlePreviewExample() {
  // Mock selected software
  const selectedSoftware = [
    { id: 'vscode', name: 'Visual Studio Code', selectedVersion: '1.85.0', size: '92 MB' },
    { id: 'nodejs', name: 'Node.js', selectedVersion: '20.10.0', size: '31 MB' },
    { id: 'chrome', name: 'Google Chrome', selectedVersion: '120.0.6099', size: '89 MB' }
  ];

  const handleRemoveItem = (id: string) => {
    console.log('Remove item:', id);
  };

  const handleGenerateBundle = () => {
    console.log('Generate bundle triggered');
  };

  return (
    <div className="max-w-md">
      <BundlePreview 
        selectedSoftware={selectedSoftware} 
        onRemoveItem={handleRemoveItem}
        onGenerateBundle={handleGenerateBundle}
      />
    </div>
  );
}