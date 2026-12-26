interface FloatingShapesProps {
  variant?: 'hero' | 'about' | 'contact';
}

export function FloatingShapes({ variant = 'hero' }: FloatingShapesProps) {
  if (variant === 'about') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="shape-sphere-light shape-float-slow absolute -right-12 top-16 h-40 w-40 opacity-60 sm:h-52 sm:w-52 lg:right-8 lg:top-20"
        />
        <div
          className="shape-float-reverse absolute bottom-12 right-1/4 hidden h-20 w-20 rounded-2xl border border-zinc-300/80 bg-gradient-to-br from-white via-zinc-100 to-zinc-300/70 shadow-lg rotate-12 lg:block"
        />
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="shape-sphere-light shape-float-reverse absolute -right-16 bottom-8 h-48 w-48 opacity-45 sm:h-64 sm:w-64"
        />
        <div
          className="shape-float-slow absolute left-10 top-14 hidden h-14 w-14 rounded-full border-[6px] border-zinc-200 shadow-sm lg:block"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Large obsidian & magenta rim-lit 3D sphere */}
      <div
        className="shape-sphere-dark shape-float-slow absolute -right-14 top-10 h-56 w-56 opacity-90 sm:right-6 sm:top-14 sm:h-72 sm:w-72 lg:right-[6%] lg:top-16 lg:h-80 lg:w-80"
      />

      {/* Tilted orbital torus ring */}
      <div className="absolute right-[24%] top-[62%] hidden h-44 w-44 [perspective:900px] lg:block">
        <div className="shape-torus-ring shape-ring-spin h-full w-full" />
      </div>

      {/* Bevelled frosted glass prism */}
      <div
        className="shape-prism-dark shape-float-reverse absolute bottom-16 left-6 hidden h-24 w-24 rotate-[18deg] sm:block lg:bottom-20 lg:left-[4%]"
      />

      {/* Secondary small satin sphere */}
      <div
        className="shape-sphere-dark shape-float-reverse absolute left-[46%] top-24 hidden h-14 w-14 opacity-80 lg:block"
      />
    </div>
  );
}
