function Button({ children, variant = "primary" }) {
  const base =
    "px-6 py-2 rounded-md transition-all duration-300 text-sm font-medium";

  const styles = {
    primary: "bg-accent hover:bg-red-700",
    outline:
      "border border-white/20 hover:border-accent hover:text-accent",
  };

  return <button className={`${base} ${styles[variant]}`}>{children}</button>;
}

export default Button;