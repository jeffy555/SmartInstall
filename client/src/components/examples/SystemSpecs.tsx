import SystemSpecs from '../SystemSpecs';

export default function SystemSpecsExample() {
  const handleSpecsDetected = (specs: any) => {
    console.log('System specs detected:', specs);
  };

  return (
    <div className="max-w-2xl">
      <SystemSpecs onSpecsDetected={handleSpecsDetected} />
    </div>
  );
}