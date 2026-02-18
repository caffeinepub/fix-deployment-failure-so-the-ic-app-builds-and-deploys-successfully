import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Shield, Info } from 'lucide-react';

export default function InfoSection() {
  return (
    <div className="space-y-4">
      <Card className="border-primary/30 terminal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-mono">
            <Info className="h-5 w-5 text-primary" />
            System Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground font-mono">
          <p>
            This vehicle registration lookup tool queries public data sources for license plate information. 
            Enter any registration number to retrieve available details.
          </p>
          <p>
            The system attempts a direct API call first, with automatic fallback to a backend proxy 
            to ensure reliable results.
          </p>
        </CardContent>
      </Card>

      <Card className="border-primary/30 terminal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-mono">
            <AlertCircle className="h-5 w-5 text-accent" />
            Limitations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground font-mono">
          <p>
            Results depend on the availability and accuracy of public data sources. Not all vehicle 
            registrations may return complete information.
          </p>
          <p>
            This tool is provided as-is without guarantees of accuracy, completeness, or coverage. 
            Use results for informational purposes only.
          </p>
        </CardContent>
      </Card>

      <Card className="border-primary/30 terminal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-mono">
            <Shield className="h-5 w-5 text-primary" />
            Privacy Notice
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground font-mono">
          <p>
            Registration numbers you query are processed to retrieve publicly available information. 
            No personal data is stored or tracked beyond the lookup request.
          </p>
          <p>
            All queries are handled securely through the Internet Computer blockchain infrastructure.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
