import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/common/Layout";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "no",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Signup attempt:", formData);
    navigate("/profile");
  };

  return (
    <Layout className=" !bg-page justify-start pt-8 overflow-y-auto no-scrollbar">
      <div className="animate-fade-in pb-8">
        <h1 className="text-3xl font-semibold text-text-primary mb-8 leading-tight">
          Create your <br /> PopX account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <Input
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <Input
            label="Phone number"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <Input
            label="Email address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <Input
            label="Company name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
          />

          <div className="mb-8 mt-2">
            <p className="text-base text-text-primary font-medium mb-4">
              Are you an Agency? <span className="text-error">*</span>
            </p>
            <div className="flex gap-6">
              {["Yes", "No"].map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div className="relative">
                    <input
                      type="radio"
                      name="isAgency"
                      value={option.toLowerCase()}
                      checked={formData.isAgency === option.toLowerCase()}
                      onChange={handleChange}
                      className="peer sr-only"
                    />
                    <div className="w-5 h-5 border-2 border-[#CBCBCB] rounded-full peer-checked:border-primary peer-checked:bg-primary transition-all duration-200"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></div>
                  </div>
                  <span className="text-text-primary text-base">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth className="mt-4">
            Create Account
          </Button>
        </form>
      </div>
    </Layout>
  );
};
