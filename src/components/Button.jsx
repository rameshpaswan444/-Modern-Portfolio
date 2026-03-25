
export const Button = ({ className, size="default", children, ...props }) => {

  const baseClasses =
    "relative overflow-hidden rounded-full font-small focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-color text-primary-foreground hover:bg-primary/90";

 const sizeClasses = {
  sm: "px-3 py-1 text-sm",
  md: "px-5 py-2",
  lg: "px-8 py-3 text-lg"
};
    const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;

  return (
    <button size = "md"className={classes} {...props}>
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};