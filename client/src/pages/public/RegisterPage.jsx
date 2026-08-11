import { useEffect } from "react";

import {
  useForm
} from "react-hook-form";

import {
  Link,
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthLayout from "../../components/common/AuthLayout.jsx";
import Input from "../../components/common/Input.jsx";
import PasswordInput from "../../components/common/PasswordInput.jsx";
import Button from "../../components/common/Button.jsx";

import { useAuth } from "../../hooks/useAuth.js";

const RegisterPage = () => {
  const navigate = useNavigate();

  const {
    register: registerUser,
    isAuthenticated,
    user
  } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const password = watch("password");

  useEffect(() => {
    if (!isAuthenticated || !user) {
      return;
    }

    if (user.role === "ADMIN") {
      navigate("/admin/dashboard", {
        replace: true
      });
    } else {
      navigate("/candidate/dashboard", {
        replace: true
      });
    }
  }, [
    isAuthenticated,
    user,
    navigate
  ]);

  const onSubmit = async (data) => {
    try {
      await registerUser({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password
      });

      toast.success(
        "Account created successfully"
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to create account"
      );
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      description="Register as a candidate to access online assessments."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-slate-900 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          id="name"
          label="Full name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            required:
              "Full name is required",

            minLength: {
              value: 2,
              message:
                "Name must contain at least 2 characters"
            },

            maxLength: {
              value: 100,
              message:
                "Name cannot exceed 100 characters"
            }
          })}
        />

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
          placeholder="Create a password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password", {
            required:
              "Password is required",

            minLength: {
              value: 6,
              message:
                "Password must contain at least 6 characters"
            }
          })}
        />

        <PasswordInput
          id="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={
            errors.confirmPassword?.message
          }
          {...register(
            "confirmPassword",
            {
              required:
                "Please confirm your password",

              validate: (value) =>
                value === password ||
                "Passwords do not match"
            }
          )}
        />

        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          className="w-full"
        >
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;