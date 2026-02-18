import { Car } from 'lucide-react';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/30 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/85 shadow-glow">
      <div className="container mx-auto px-4 lg:px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/60 shadow-glow">
            <Car className="h-5 w-5 text-background" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight font-mono text-primary">Vehicle Lookup</h1>
            <p className="text-xs text-muted-foreground font-mono">Registration database query</p>
          </div>
        </div>
      </div>
    </header>
  );
}
