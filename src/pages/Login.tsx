import { useEffect, useState, type FC, type FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { IconUser, IconLock, IconEye, IconEyeOff } from "@tabler/icons-react";
import Button from "../components/Button";
import "../styles/Login.scss";

type LoginFormValues = {
  username: string;
  password: string;
  remember: boolean;
};

type FormErrors = {
  username?: string;
  password?: string;
};

const Login: FC = () => {
  const navigate = useNavigate();
  const { login, isLoading, isAuthenticated } = useAuth();

  const [formValues, setFormValues] = useState<LoginFormValues>({
    username: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/books", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validateField = (name: keyof FormErrors, value: string): string | undefined => {
    if (!value.trim()) {
      return `Please enter your ${name}!`;
    }
    return undefined;
  };

  const handleChange = (name: keyof LoginFormValues, value: string | boolean) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (isSubmitted && typeof value === "string") {
      const error = validateField(name as keyof FormErrors, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors: FormErrors = {
      username: validateField("username", formValues.username),
      password: validateField("password", formValues.password),
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((error) => error !== undefined);

    if (!hasErrors) {
      await login(formValues);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-form__card">
        <div className="login-form__input-wrapper">
          <label htmlFor="username" className="login-form__label">
            Username
          </label>
          <div className="login-form__username">
            <IconUser size={24} />
            <input
              id="username"
              type="text"
              className="login-form__input"
              placeholder="Enter your username"
              value={formValues.username}
              onChange={(e) => handleChange("username", e.target.value)}
              disabled={isLoading}
              aria-invalid={isSubmitted && !!errors.username}
              aria-describedby={errors.username ? "username-error" : undefined}
            />
          </div>
          {isSubmitted && errors.username && (
            <div id="username-error" className="login-form__error" role="alert" aria-live="polite">
              {errors.username}
            </div>
          )}
        </div>
        <div className="login-form__input-wrapper">
          <label htmlFor="password" className="login-form__label">
            Password
          </label>
          <div className="login-form__password">
            <IconLock size={24} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className="login-form__input"
              placeholder="Enter your password"
              value={formValues.password}
              onChange={(e) => handleChange("password", e.target.value)}
              disabled={isLoading}
              aria-invalid={isSubmitted && !!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            <button
              type="button"
              className="login-form__password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
            </button>
          </div>
          {isSubmitted && errors.password && (
            <div id="password-error" className="login-form__error" role="alert" aria-live="polite">
              {errors.password}
            </div>
          )}
        </div>
        <div className="login-form__checkbox">
          <label htmlFor="remember">
            <input
              id="remember"
              type="checkbox"
              className="login-form__checkbox-input"
              checked={formValues.remember}
              onChange={(e) => handleChange("remember", e.target.checked)}
              disabled={isLoading}
            />
            <span className="login-form__checkbox-label">Remember me</span>
          </label>
        </div>

        <Button type="submit" className="btn--primary login-form__button" disabled={isLoading}>
          {isLoading ? "Loading..." : "Submit"}
        </Button>
      </div>
    </form>
  );
};

export default Login;
