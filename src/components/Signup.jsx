import { useState } from "react";
import { useDispatch } from "react-redux";
import authService from "../appwrite/auth.service";
import { login as authLogin } from "../features/authSlice";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Button, Logo, Input } from "../components";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors }, // TODO: Set react hook form erro
  } = useForm({
    defaultValues: { email: "", password: "", name: "" },
  });

  const create = async (data) => {
    setError("");
    try {
      const user = await authService.createUser(data);
      if (user) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin(userData));
        }
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(create)}>
          <div className="space-y-5">
            <Input
              label="Full Name: "
              placeholder="Enter your full name"
              {...register("name", {
                required: "Full name is required",
              })}
            />
            <Input
              type="email"
              label="Email: "
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
              })}
            />
            <Input
              type="password"
              placeholder="Enter your password"
              label="Password: "
              {...register("password", {
                required: "Password is required",
              })}
            />
            <Button type="submit">Create Account</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
