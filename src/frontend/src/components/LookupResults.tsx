import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface LookupResultsProps {
  data: unknown;
  source: 'direct' | 'backend';
}

export default function LookupResults({ data, source }: LookupResultsProps) {
  const isObject = typeof data === 'object' && data !== null && !Array.isArray(data);
  const isArray = Array.isArray(data);
  const isString = typeof data === 'string';

  return (
    <Card className="border-border/60 shadow-soft-lg">
      <CardHeader className="bg-gradient-to-br from-success/5 to-primary/5">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Lookup Results
          </CardTitle>
          <Badge variant="outline" className="text-xs font-medium">
            {source === 'direct' ? 'DIRECT' : 'PROXY'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {isObject && <ObjectDisplay data={data as Record<string, unknown>} />}
        {isArray && <ArrayDisplay data={data as unknown[]} />}
        {isString && <TextDisplay data={data as string} />}
        {!isObject && !isArray && !isString && (
          <div className="text-sm text-muted-foreground">
            <pre className="font-mono text-xs bg-muted/50 p-4 rounded-md overflow-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ObjectDisplay({ data }: { data: Record<string, unknown> }) {
  const entries = Object.entries(data);

  return (
    <div className="space-y-3">
      {entries.map(([key, value]) => (
        <div key={key} className="space-y-1">
          <div className="flex items-start gap-3">
            <span className="text-sm font-semibold text-foreground min-w-[140px] capitalize">
              {key.replace(/_/g, ' ')}:
            </span>
            <div className="flex-1">
              <ValueDisplay value={value} />
            </div>
          </div>
          <Separator className="opacity-50" />
        </div>
      ))}
    </div>
  );
}

function ArrayDisplay({ data }: { data: unknown[] }) {
  if (data.length === 0) {
    return <p className="text-sm text-muted-foreground">No data available</p>;
  }

  return (
    <ScrollArea className="h-[400px] w-full rounded-md border border-border/50 p-4">
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {index + 1}
              </Badge>
            </div>
            <div className="pl-4">
              <ValueDisplay value={item} />
            </div>
            {index < data.length - 1 && <Separator className="opacity-50" />}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

function TextDisplay({ data }: { data: string }) {
  // Try to parse as JSON for better display
  try {
    const parsed = JSON.parse(data);
    if (typeof parsed === 'object' && parsed !== null) {
      return <ObjectDisplay data={parsed as Record<string, unknown>} />;
    }
  } catch {
    // Not JSON, display as text
  }

  return (
    <ScrollArea className="h-[300px] w-full">
      <pre className="font-mono text-xs bg-muted/50 p-4 rounded-md whitespace-pre-wrap break-words select-text">
        {data}
      </pre>
    </ScrollArea>
  );
}

function ValueDisplay({ value }: { value: unknown }) {
  const [isOpen, setIsOpen] = useState(false);

  if (value === null || value === undefined) {
    return <span className="text-sm text-muted-foreground italic">N/A</span>;
  }

  if (typeof value === 'boolean') {
    return (
      <Badge variant={value ? 'default' : 'secondary'} className="text-xs">
        {value ? 'Yes' : 'No'}
      </Badge>
    );
  }

  if (typeof value === 'number') {
    return <span className="text-sm font-medium">{value}</span>;
  }

  if (typeof value === 'string') {
    return <span className="text-sm">{value}</span>;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="text-sm text-muted-foreground italic">Empty list</span>;
    }

    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="flex items-center gap-1 text-sm text-primary hover:underline">
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          {value.length} {value.length === 1 ? 'item' : 'items'}
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2 pl-4 space-y-2">
          {value.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-xs text-muted-foreground">•</span>
              <ValueDisplay value={item} />
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) {
      return <span className="text-sm text-muted-foreground italic">Empty object</span>;
    }

    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="flex items-center gap-1 text-sm text-primary hover:underline">
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          {entries.length} {entries.length === 1 ? 'property' : 'properties'}
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2 pl-4 space-y-2">
          {entries.map(([key, val]) => (
            <div key={key} className="flex items-start gap-2">
              <span className="text-xs font-medium text-muted-foreground min-w-[100px]">
                {key}:
              </span>
              <ValueDisplay value={val} />
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return <span className="text-sm">{String(value)}</span>;
}
