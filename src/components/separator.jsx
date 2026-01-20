export const Separator = ({ orientation = "horizontal", className = "" }) => {
  const isVertical = orientation === "vertical";

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`${isVertical ? "w-px" : "h-px"} bg-white/10 ${className}`}
    />
  );
};

// Usage
/**
// horizontal
<Separator className="w-[200px] my-4" />

// vertical
<Separator orientation="vertical" className="h-12 mx-4" />
*/
