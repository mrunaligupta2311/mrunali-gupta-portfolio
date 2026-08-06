 function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed";

  const styles = {
    primary:
      "bg-gradient-to-r from-[#FF2D55] to-[#D91A4C] text-white shadow-[0_0_20px_rgba(255,45,85,0.15)] hover:shadow-[0_0_35px_rgba(255,45,85,0.35)] hover:translate-y-[-1px]",

    outline:
      "border border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-[#FF2D55] hover:text-[#FF2D55]",

    ghost:
      "text-gray-300 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;