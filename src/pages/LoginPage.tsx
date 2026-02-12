import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/common/Layout";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", formData);
    navigate("/profile");
  };

  return (
    <Layout className=" !bg-page justify-start pt-8">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-semibold text-text-primary mb-4 leading-tight">
          Signin to your <br /> PopX account
        </h1>
        <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-[90%]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className=""
            style={{ animationDelay: "0.1s" }}
          />
          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className=""
            style={{ animationDelay: "0.2s" }}
          />

          <Button
            type="submit"
            variant={
              formData.email && formData.password ? "primary" : "secondary"
            }
            fullWidth
            className="mt-4"
            disabled={!formData.email || !formData.password}
            style={{ animationDelay: "0.3s" }}
          >
            Login
          </Button>
        </form>
      </div>
    </Layout>
  );
};
