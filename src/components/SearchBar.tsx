import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { elements } from '@/data/elements';
import { Link } from 'react-router-dom';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const filteredElements = useMemo(() => {
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase();
    return elements
      .filter(el => 
        el.name.toLowerCase().includes(lowerQuery) ||
        el.symbol.toLowerCase().includes(lowerQuery) ||
        el.atomicNumber.toString() === query
      )
      .slice(0, 8);
  }, [query]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search elements by name, symbol, or number..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="pl-10 pr-4 h-12 bg-card border-border/50 focus:border-primary/50 rounded-xl"
        />
      </div>
      
      {isFocused && filteredElements.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50 animate-scale-in">
          {filteredElements.map(element => (
            <Link
              key={element.atomicNumber}
              to={`/element/${element.name.toLowerCase()}`}
              className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-lg">
                <span className="font-bold text-primary">{element.symbol}</span>
              </div>
              <div>
                <p className="font-medium text-foreground">{element.name}</p>
                <p className="text-xs text-muted-foreground">
                  Atomic Number: {element.atomicNumber} • Mass: {element.atomicMass}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
