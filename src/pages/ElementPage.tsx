import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { AtomicStructure } from '@/components/AtomicStructure';
import { getElementByName, getCategoryLabel } from '@/data/elements';
import { ArrowLeft, Atom, Beaker, Lightbulb, FlaskConical, Thermometer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const ElementPage = () => {
  const { name } = useParams<{ name: string }>();
  const element = name ? getElementByName(name) : undefined;

  if (!element) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Element Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The element you're looking for doesn't exist in our database.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Periodic Table
          </Link>
        </div>
      </div>
    );
  }

  const shellNames = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16 border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-element-nonmetal/5" />
        <div className="container relative">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Periodic Table
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <Badge variant="secondary" className="mb-4">
                {getCategoryLabel(element.category)}
              </Badge>
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-6xl md:text-8xl font-bold text-primary">
                  {element.symbol}
                </span>
                <span className="text-3xl md:text-4xl font-light text-muted-foreground">
                  {element.atomicNumber}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{element.name}</h1>
              <p className="text-muted-foreground text-lg mb-6">
                {element.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="glass-card p-4 text-center">
                  <p className="text-2xl font-bold text-primary">{element.atomicMass}</p>
                  <p className="text-xs text-muted-foreground">Atomic Mass</p>
                </div>
                <div className="glass-card p-4 text-center">
                  <p className="text-2xl font-bold text-primary">{element.state}</p>
                  <p className="text-xs text-muted-foreground">State at STP</p>
                </div>
                <div className="glass-card p-4 text-center">
                  <p className="text-2xl font-bold text-primary">{element.electronegativity || 'N/A'}</p>
                  <p className="text-xs text-muted-foreground">Electronegativity</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center animate-scale-in">
              <AtomicStructure element={element} size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Atomic Structure Section */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Atom className="h-5 w-5 text-primary" />
                  Atomic Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{element.protons}</p>
                    <p className="text-sm text-muted-foreground">Protons</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{element.neutrons}</p>
                    <p className="text-sm text-muted-foreground">Neutrons</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{element.electrons}</p>
                    <p className="text-sm text-muted-foreground">Electrons</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{element.valenceElectrons}</p>
                    <p className="text-sm text-muted-foreground">Valence e⁻</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Electron Shells</h4>
                  <div className="flex flex-wrap gap-2">
                    {element.electronsPerShell.map((count, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 rounded-full"
                      >
                        <span className="font-semibold text-primary">{shellNames[index]}</span>
                        <span className="text-muted-foreground">=</span>
                        <span className="font-medium">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Electron Configuration</h4>
                  <code className="block p-3 bg-muted/50 rounded-lg font-mono text-sm">
                    {element.electronConfiguration}
                  </code>
                </div>
              </CardContent>
            </Card>

            {/* Physical & Chemical Properties */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5 text-primary" />
                  Physical & Chemical Properties
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">State of Matter</TableCell>
                      <TableCell className="capitalize">{element.state}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Melting Point</TableCell>
                      <TableCell>
                        {element.meltingPoint !== undefined ? `${element.meltingPoint} °C` : 'Unknown'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Boiling Point</TableCell>
                      <TableCell>
                        {element.boilingPoint !== undefined ? `${element.boilingPoint} °C` : 'Unknown'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Density</TableCell>
                      <TableCell>
                        {element.density !== undefined ? `${element.density} g/cm³` : 'Unknown'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Electronegativity</TableCell>
                      <TableCell>
                        {element.electronegativity !== undefined ? element.electronegativity : 'N/A'}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Ionization Energy</TableCell>
                      <TableCell>
                        {element.ionizationEnergy !== undefined ? `${element.ionizationEnergy} kJ/mol` : 'Unknown'}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Isotopes Section */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FlaskConical className="h-5 w-5 text-primary" />
                  Isotopes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mass Number</TableHead>
                      <TableHead>Abundance</TableHead>
                      <TableHead>Stability</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {element.isotopes.map((isotope, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <sup>{isotope.massNumber}</sup>{element.symbol}
                        </TableCell>
                        <TableCell>
                          {isotope.abundance !== undefined 
                            ? `${isotope.abundance}%` 
                            : isotope.halfLife || 'Trace'}
                        </TableCell>
                        <TableCell>
                          <Badge variant={isotope.stable ? 'default' : 'destructive'}>
                            {isotope.stable ? 'Stable' : 'Radioactive'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Uses Section */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Uses in Real Life
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {element.uses.map((use, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{use}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Discovery Info */}
          {element.discoveredBy && (
            <Card className="mt-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Beaker className="h-5 w-5 text-primary" />
                  Discovery
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {element.name} was discovered by <strong>{element.discoveredBy}</strong>
                  {element.yearDiscovered && ` in ${element.yearDiscovered}`}.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Atom className="h-5 w-5 text-primary" />
              <span className="font-semibold">periodictable.in</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} periodictable.in. Made for students with ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ElementPage;
