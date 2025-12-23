import { Link } from "react-router-dom";

const Button = ({
  children,
  to,
  type = "button",
  variant = "primary",
  onClick,
}) => {
  const baseStyles = "inline-flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 text-sm font-medium rounded-md transition"

  const variants = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "border border-black text-black hover:bg-black hover:text-white",
  };

  if (to) {
    return (
      <Link 
      to={to}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}>
        {children}
      </Link>
    );
  }


  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  )

}

export default Button