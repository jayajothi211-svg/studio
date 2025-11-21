import { Leaf } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Leaf className="h-5 w-5" />
      </div>
      <span className="font-headline">EcoToken</span>
    </div>
  );
}
