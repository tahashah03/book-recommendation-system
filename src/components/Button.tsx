import type { FC, ReactNode, ButtonHTMLAttributes } from "react";
import "../styles/Button.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

const Button: FC<ButtonProps> = ({ children, className = "", ...props }) => {
  return (
    <button className={`btn ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
