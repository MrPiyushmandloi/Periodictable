import { Element, getCategoryLabel } from '@/data/elements';
import { Link } from 'react-router-dom';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ElementCellProps {
  element: Element;
}

const getCategoryClass = (category: Element['category']): string => {
  const classes: Record<Element['category'], string> = {
    'alkali-metal': 'element-alkali-metal',
    'alkaline-earth': 'element-alkaline-earth',
    'transition-metal': 'element-transition-metal',
    'post-transition': 'element-post-transition',
    'metalloid': 'element-metalloid',
    'nonmetal': 'element-nonmetal',
    'halogen': 'element-halogen',
    'noble-gas': 'element-noble-gas',
    'lanthanide': 'element-lanthanide',
    'actinide': 'element-actinide',
    'unknown': 'element-unknown',
  };
  return classes[category];
};

export const ElementCell = ({ element }: ElementCellProps) => {
  return (
    <Tooltip delayDuration={100}>
      <TooltipTrigger asChild>
        <Link
          to={`/element/${element.name.toLowerCase()}`}
          className={`element-cell ${getCategoryClass(element.category)} flex flex-col items-center justify-center p-1 rounded-md border-2 aspect-square min-w-[40px] min-h-[40px] md:min-w-[50px] md:min-h-[50px] lg:min-w-[60px] lg:min-h-[60px]`}
        >
          <span className="text-[8px] md:text-[10px] text-muted-foreground font-medium">
            {element.atomicNumber}
          </span>
          <span className="text-sm md:text-lg lg:text-xl font-bold text-foreground">
            {element.symbol}
          </span>
          <span className="text-[6px] md:text-[8px] lg:text-[9px] text-muted-foreground truncate max-w-full px-0.5">
            {element.name}
          </span>
        </Link>
      </TooltipTrigger>
      <TooltipContent 
        side="top" 
        className="glass-card p-4 max-w-xs animate-scale-in"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">{element.symbol}</span>
            <span className="text-lg font-medium">{element.name}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">Atomic Mass:</span>
              <span className="ml-1 font-medium">{element.atomicMass}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Category:</span>
              <span className="ml-1 font-medium">{getCategoryLabel(element.category)}</span>
            </div>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">Electron Config:</span>
            <span className="ml-1 font-mono text-xs">{element.electronConfiguration}</span>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
