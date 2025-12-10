import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { PeriodicTable } from '@/components/PeriodicTable';
import { Atom, BookOpen, FlaskConical, Sparkles } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-element-nonmetal/5" />
        <div className="container relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              Interactive Learning for Students
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
              Explore the
              <span className="gradient-text"> Periodic Table</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Discover all 118 elements with detailed information about atomic structure, 
              properties, isotopes, and real-world applications. Perfect for students and chemistry enthusiasts.
            </p>
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <SearchBar />
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {[
              {
                icon: Atom,
                title: 'Atomic Structure',
                description: 'Visualize electron configurations and orbital diagrams',
              },
              {
                icon: FlaskConical,
                title: 'Chemical Properties',
                description: 'Learn about electronegativity, ionization energy, and more',
              },
              {
                icon: BookOpen,
                title: 'Real-World Uses',
                description: 'Discover industrial, medical, and everyday applications',
              },
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className="glass-card p-6 text-center animate-slide-up hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Periodic Table Section */}
      <section id="elements" className="py-12 md:py-16">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Complete Periodic Table</h2>
            <p className="text-muted-foreground">Click on any element to learn more about it</p>
          </div>
          <PeriodicTable />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">About periodictable.in</h2>
            <p className="text-muted-foreground mb-6">
              Our mission is to make chemistry education accessible and engaging for students worldwide. 
              The periodic table is more than just a chart – it's a map of all the building blocks of matter 
              that make up everything in our universe.
            </p>
            <p className="text-muted-foreground">
              Each element page provides comprehensive information including atomic structure, 
              physical and chemical properties, isotope data, and real-world applications. 
              Whether you're studying for an exam or just curious about the elements, 
              we've got you covered.
            </p>
          </div>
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

export default Index;
