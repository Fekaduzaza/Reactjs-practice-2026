import React, { useState } from "react";
import { useForm } from "react-hook-form";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    alert(`Email: ${data.email}\nPassword: ${data.password}`);
  };
  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h1>SignUp</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Email:
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
            />
          </label>
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            password:
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 4,
                  message: "Password must be at least 4 characters",
                },
                maxLength: {
                  value: 12,
                  message: "Password must be at most 12 characters",
                },
              })}
            />
          </label>
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </div>

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
};

export default SignUp;
