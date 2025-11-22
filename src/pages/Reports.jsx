import { FileText } from 'lucide-react';

export function Reports() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
      <div className="p-4 bg-secondary rounded-full text-muted-foreground">
        <FileText size={48} />
      </div>
      <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
      <p className="text-muted-foreground max-w-md">
        Advanced reporting features like Quarterly Reports, K-1 Generation, and Custom Exports will be available here.
      </p>
    </div>
  );
}
