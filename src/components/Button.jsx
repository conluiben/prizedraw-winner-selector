import Link from "next/link";

const Button = ({ href = "#", children }) => {
  return (
    <Link
      href={href}
      className="px-6 py-4 bg-slate-200 hover:bg-slate-100 rounded-lg duration-200"
    >
      {children}
    </Link>
  );
};

export default Button;
