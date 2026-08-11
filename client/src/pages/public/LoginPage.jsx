import { useEffect } from "react";

import {
  useForm
} from "react-hook-form";

import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthLayout from "../../components/common/AuthLayout.jsx";
import Input from "../../components/common/Input.jsx";
import PasswordInput from "../../components/common/PasswordInput.jsx";
import Button from "../../components/common/Button.jsx";

import { useAuth } from "../../hooks/useAuth.js";

const LoginPage = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const {
    isAuthenticated,
    user,
    login
  } = useAuth();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  useEffect(() => {
    if (!isAuthenticated || !user) {
      return;
    }

    if (location.state?.from) {
      navigate(
        location.state.from,
        {
          replace: true
        }
      );

      return;
    }

    if (user.role === "ADMIN") {
      navigate(
        "/admin/dashboard",
        {
          replace: true
        }
      );

      return;
    }

    navigate(
      "/candidate/dashboard",
      {
        replace: true
      }
    );
  }, [
    isAuthenticated,
    user,
    navigate,
    location.state
  ]);

  const onSubmit = async (data) => {
    try {
      await login(data);

      toast.success(
        "Login successful"
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to login"
      );
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to access your assessment portal."
      footer={
        <>
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-slate-900 hover:underline"
          >
            Create candidate account
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          id="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required:
              "Email is required",
            pattern: {
              value:
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message:
                "Enter a valid email address"
            }
          })}
        />

        <PasswordInput
          id="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", {
            required:
              "Password is required"
          })}
        />

        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          className="w-full"
        >
          Sign in
        </Button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;