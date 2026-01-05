import { forwardRef } from "react";

const Card = forwardRef(
  ({ children, className = "", hover = false, ...props }, ref) => {
    const baseClasses =
      "bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm";
    const hoverClasses = hover ? "card-hover" : "";

    const classes = `${baseClasses} ${hoverClasses} ${className}`;

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
