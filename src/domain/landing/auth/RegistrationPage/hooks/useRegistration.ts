import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useOnboarding } from "./useOnboarding.ts";
import {
  isEmployeeRange,
  type CreateUserWithOrgPayload,
} from "../type/RegistrationType.ts";
import { createAccount } from "../service/RegistrationService.ts";

export function useRegistration() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const { organization, user } = useOnboarding();
  const navigate = useNavigate();

  const nextStep = () => {
    if (!organization.country) {
      toast.error("Choose a country from the search results.");
      return;
    }

    if (!isEmployeeRange(organization.employeeRange)) {
      toast.error("Select an employee range.");
      return;
    }

    setCurrentStep(2);
  };
  const previousStep = () => setCurrentStep(1);

  const handleRegistration = async () => {
    if (isSubmitting || registrationComplete) return;

    if (user.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (
      !organization.name.trim() ||
      !organization.industry ||
      !organization.country ||
      !organization.organizationEmail.trim() ||
      !isEmployeeRange(organization.employeeRange) ||
      !user.name.trim() ||
      !user.email.trim()
    ) {
      toast.error("Complete all required fields before creating your account.");
      return;
    }

    const registrationPayload: CreateUserWithOrgPayload = {
      organization: {
        name: organization.name.trim(),
        industry: organization.industry,
        employeeRange: organization.employeeRange,
        country: organization.country,
        organizationEmail: organization.organizationEmail.trim(),
      },
      user: {
        name: user.name.trim(),
        email: user.email.trim(),
        password: user.password,
      },
    };

    setIsSubmitting(true);
    try {
      const response = await createAccount(registrationPayload);
      sessionStorage.setItem("authToken", response.token);
      setRegistrationComplete(true);
      toast.success(response.message || "Account created successfully.");
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message ?? error.message
        : error instanceof Error
          ? error.message
          : "Unable to create your account.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    currentStep,
    isSubmitting,
    registrationComplete,
    nextStep,
    previousStep,
    handleRegistration,
  };
}
