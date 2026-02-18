import { useState } from 'react';
import { usePhoneLookup } from '../hooks/usePhoneLookup';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Loader2, Car, Search, AlertCircle, RotateCcw } from 'lucide-react';
import InfoSection from '../components/InfoSection';
import LookupResults from '../components/LookupResults';

export default function PhoneLookupPage() {
  const [registration, setRegistration] = useState('');
  const [validationError, setValidationError] = useState('');
  const { mutate, isPending, data, error, reset } = usePhoneLookup();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const trimmed = registration.trim();
    if (!trimmed) {
      setValidationError('Please enter a vehicle registration number');
      return;
    }

    reset();
    mutate(trimmed);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegistration(e.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  const handleReset = () => {
    setRegistration('');
    setValidationError('');
    reset();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="border-b border-primary/20 bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 terminal-grid"></div>
        <div className="container mx-auto px-4 lg:px-6 py-12 lg:py-16 relative">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center max-w-7xl mx-auto">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-mono text-primary glow-text">
                  Vehicle Registration Lookup
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                  Query vehicle registration data from public sources. 
                  Retrieve detailed information about any license plate instantly.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full"></div>
              <img
                src="/assets/generated/vehicle-lookup-hero.dim_1600x900.png"
                alt="Vehicle registration lookup terminal interface"
                className="w-full h-auto rounded-xl shadow-glow border border-primary/30 relative"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 max-w-7xl mx-auto">
          {/* Left Column - Lookup Form and Results */}
          <div className="lg:col-span-8 space-y-6">
            {/* Sticky Search Card */}
            <div className="lg:sticky lg:top-20 z-10">
              <Card className="border-primary/30 shadow-glow bg-card/95 backdrop-blur-sm terminal-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2 text-xl font-mono">
                        <Search className="h-5 w-5 text-primary" />
                        Enter Registration Number
                      </CardTitle>
                      <CardDescription className="font-mono text-xs">
                        Query vehicle registration database
                      </CardDescription>
                    </div>
                    {(data || error) && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleReset}
                        className="gap-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Reset
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-input" className="text-sm font-medium font-mono">
                        Registration Number
                      </Label>
                      <Input
                        id="reg-input"
                        type="text"
                        placeholder="e.g., MH12AB1234"
                        value={registration}
                        onChange={handleInputChange}
                        disabled={isPending}
                        className="h-11 text-base font-mono border-primary/30 focus:border-primary/50 bg-background/50"
                        autoComplete="off"
                      />
                      {validationError && (
                        <p className="text-sm text-destructive flex items-center gap-1.5 font-mono">
                          <AlertCircle className="h-4 w-4" />
                          {validationError}
                        </p>
                      )}
                    </div>
                    <Button
                      type="submit"
                      disabled={isPending || !registration.trim()}
                      className="w-full h-11 text-base font-semibold shadow-glow font-mono bg-primary hover:bg-primary/90"
                      size="lg"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Querying database...
                        </>
                      ) : (
                        <>
                          <Search className="mr-2 h-5 w-5" />
                          Lookup Registration
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Error Display */}
            {error && (
              <Alert variant="destructive" className="shadow-glow border-destructive/50 font-mono">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription className="ml-2">
                  <strong>ERROR:</strong> {error.message}
                </AlertDescription>
              </Alert>
            )}

            {/* Results Display */}
            {data && !error && (
              <LookupResults data={data.data} source={data.source} />
            )}

            {/* Empty State */}
            {!data && !error && !isPending && (
              <Card className="border-primary/20 bg-muted/20 terminal-card">
                <CardContent className="pt-8 pb-8">
                  <div className="text-center text-muted-foreground space-y-3">
                    <Car className="h-16 w-16 mx-auto opacity-40 text-primary" />
                    <p className="text-base font-medium font-mono">
                      Enter a registration number to begin query
                    </p>
                    <p className="text-sm font-mono">
                      Results will be displayed here
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Information Section */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <InfoSection />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
