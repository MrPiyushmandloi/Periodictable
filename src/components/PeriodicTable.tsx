import { elements, getCategoryLabel, ElementCategory } from '@/data/elements';
import { ElementCell } from './ElementCell';

const categoryColors: Record<ElementCategory, string> = {
  'alkali-metal': 'bg-element-alkali-bg border-element-alkali',
  'alkaline-earth': 'bg-element-alkaline-bg border-element-alkaline',
  'transition-metal': 'bg-element-transition-bg border-element-transition',
  'post-transition': 'bg-element-post-transition-bg border-element-post-transition',
  'metalloid': 'bg-element-metalloid-bg border-element-metalloid',
  'nonmetal': 'bg-element-nonmetal-bg border-element-nonmetal',
  'halogen': 'bg-element-halogen-bg border-element-halogen',
  'noble-gas': 'bg-element-noble-bg border-element-noble',
  'lanthanide': 'bg-element-lanthanide-bg border-element-lanthanide',
  'actinide': 'bg-element-actinide-bg border-element-actinide',
  'unknown': 'bg-element-unknown-bg border-element-unknown',
};

export const PeriodicTable = () => {
  // Create a 2D grid for the periodic table
  const grid: (typeof elements[0] | null)[][] = Array(10).fill(null).map(() => Array(18).fill(null));
  
  elements.forEach(element => {
    if (element.position.row <= 10 && element.position.col <= 18) {
      grid[element.position.row - 1][element.position.col - 1] = element;
    }
  });

  const categories: ElementCategory[] = [
    'alkali-metal',
    'alkaline-earth',
    'transition-metal',
    'post-transition',
    'metalloid',
    'nonmetal',
    'halogen',
    'noble-gas',
    'lanthanide',
    'actinide',
  ];

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="min-w-[900px] lg:min-w-[1100px]">
        {/* Main periodic table grid */}
        <div className="grid gap-0.5 md:gap-1" style={{ gridTemplateColumns: 'repeat(18, minmax(40px, 1fr))' }}>
          {/* Rows 1-7 */}
          {grid.slice(0, 7).map((row, rowIndex) => (
            row.map((element, colIndex) => (
              <div 
                key={`${rowIndex}-${colIndex}`} 
                className={`${!element ? 'invisible' : ''}`}
                style={{
                  gridRow: rowIndex + 1,
                  gridColumn: colIndex + 1,
                }}
              >
                {element && <ElementCell element={element} />}
              </div>
            ))
          ))}
        </div>

        {/* Gap between main table and lanthanides/actinides */}
        <div className="h-4 md:h-6" />

        {/* Lanthanides (Row 9) and Actinides (Row 10) */}
        <div className="grid gap-0.5 md:gap-1" style={{ gridTemplateColumns: 'repeat(18, minmax(40px, 1fr))' }}>
          {/* Lanthanides row */}
          {grid[8].map((element, colIndex) => (
            <div 
              key={`lanthanide-${colIndex}`} 
              className={`${!element ? 'invisible' : ''}`}
              style={{
                gridColumn: colIndex + 1,
              }}
            >
              {element && <ElementCell element={element} />}
            </div>
          ))}
          
          {/* Actinides row */}
          {grid[9].map((element, colIndex) => (
            <div 
              key={`actinide-${colIndex}`} 
              className={`${!element ? 'invisible' : ''}`}
              style={{
                gridColumn: colIndex + 1,
              }}
            >
              {element && <ElementCell element={element} />}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 md:gap-4">
          {categories.map(category => (
            <div key={category} className="flex items-center gap-1.5">
              <div className={`w-4 h-4 rounded border-2 ${categoryColors[category]}`} />
              <span className="text-xs md:text-sm text-muted-foreground">
                {getCategoryLabel(category)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
