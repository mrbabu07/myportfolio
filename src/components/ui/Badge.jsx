import { forwardRef } from "react";

const Badge = forwardRef(
  (
    { children, variant = "default", size = "md", className = "", ...props },
    ref
  ) => {
    const baseClasses = "inline-flex items-center font-medium rounded-lg";

    const variants = {
      default:
        "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
      primary: "bg-primary/10 text-primary border border-primary/20",
      secondary:
        "bg-accent-purple/10 text-accent-purple border border-accent-purple/20",
      success:
        "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
      warning:
        "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
      danger: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    };

    const sizes = {
      sm: "px-2 py-1 text-xs",
      md: "px-3 py-1.5 text-sm",
      lg: "px-4 py-2 text-base",
    };

    const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
      <span ref={ref} className={classes} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
