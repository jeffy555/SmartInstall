import SoftwareSelector from '../SoftwareSelector';

export default function SoftwareSelectorExample() {
  const handleSelectionChange = (selected: any[]) => {
    console.log('Software selection changed:', selected);
  };

  return (
    <div className="max-w-4xl">
      <SoftwareSelector onSelectionChange={handleSelectionChange} />
    </div>
  );
}