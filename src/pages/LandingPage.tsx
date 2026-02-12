import React from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/common/Layout";
import { Button } from "../components/common/Button";

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout className="!bg-page justify-end pb-10">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-semibold text-text-primary mb-2">
          Welcome to PopX
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="flex flex-col gap-3 animate-slide-up">
        <Button variant="primary" fullWidth onClick={() => navigate("/signup")}>
          Create Account
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </Button>
      </div>
    </Layout>
  );
};
