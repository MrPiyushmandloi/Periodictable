import { Element } from '@/data/elements';

interface AtomicStructureProps {
  element: Element;
  size?: 'sm' | 'md' | 'lg';
}

export const AtomicStructure = ({ element, size = 'md' }: AtomicStructureProps) => {
  const shellRadii = size === 'sm' 
    ? [30, 50, 70, 90, 110, 130, 150]
    : size === 'md'
    ? [40, 65, 90, 115, 140, 165, 190]
    : [50, 85, 120, 155, 190, 225, 260];
  
  const nucleusSize = size === 'sm' ? 20 : size === 'md' ? 28 : 36;
  const electronSize = size === 'sm' ? 6 : size === 'md' ? 8 : 10;
  const containerSize = size === 'sm' ? 180 : size === 'md' ? 240 : 320;
  const center = containerSize / 2;

  const shellColors = [
    'hsl(var(--primary))',
    'hsl(var(--nonmetal))',
    'hsl(var(--halogen))',
    'hsl(var(--noble-gas))',
    'hsl(var(--alkaline-earth))',
    'hsl(var(--lanthanide))',
    'hsl(var(--actinide))',
  ];

  return (
    <div 
      className="relative flex items-center justify-center"
      style={{ width: containerSize, height: containerSize }}
    >
      <svg width={containerSize} height={containerSize} className="absolute">
        {/* Electron shells (orbits) */}
        {element.electronsPerShell.map((_, shellIndex) => (
          <circle
            key={`shell-${shellIndex}`}
            cx={center}
            cy={center}
            r={shellRadii[shellIndex]}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="1"
            strokeDasharray="4 4"
            className="opacity-50"
          />
        ))}

        {/* Electrons */}
        {element.electronsPerShell.map((electronCount, shellIndex) => {
          const radius = shellRadii[shellIndex];
          const electrons = [];
          
          for (let i = 0; i < electronCount; i++) {
            const angle = (2 * Math.PI * i) / electronCount - Math.PI / 2;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            const animationDelay = (i * 0.1) + (shellIndex * 0.5);
            const animationDuration = 3 + shellIndex * 0.5;
            
            electrons.push(
              <g key={`electron-${shellIndex}-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={electronSize}
                  fill={shellColors[shellIndex % shellColors.length]}
                  className="drop-shadow-sm"
                  style={{
                    animation: `orbit ${animationDuration}s linear infinite`,
                    transformOrigin: `${center}px ${center}px`,
                    animationDelay: `${animationDelay}s`,
                  }}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={electronSize * 1.5}
                  fill={shellColors[shellIndex % shellColors.length]}
                  opacity="0.2"
                  style={{
                    animation: `orbit ${animationDuration}s linear infinite`,
                    transformOrigin: `${center}px ${center}px`,
                    animationDelay: `${animationDelay}s`,
                  }}
                />
              </g>
            );
          }
          return electrons;
        })}
      </svg>

      {/* Nucleus */}
      <div 
        className="absolute rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg"
        style={{ 
          width: nucleusSize * 2, 
          height: nucleusSize * 2,
          boxShadow: '0 0 20px hsl(var(--primary) / 0.3)',
        }}
      >
        <span className="text-primary-foreground font-bold text-sm">
          {element.symbol}
        </span>
      </div>
    </div>
  );
};
