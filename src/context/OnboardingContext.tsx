import { useState, type ReactNode } from 'react';
import type {
  OnboardingOrganization,
  OnboardingUser,
} from '@/config/globalTypes/KithrType';
import { OnboardingContext } from './OnboardingContextValue.ts';

interface OnboardingProviderProps {
  children: ReactNode;
}

export function OnboardingProvider({ children }: OnboardingProviderProps) {
    const [organization, setOrganization] = useState<OnboardingOrganization>({
        name: "",
        industry: "",
        employeeRange: "",
        country: "",
        organizationEmail: "",
    });

    const [user, setUser] = useState<OnboardingUser>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const updateOrganization = (data: Partial<OnboardingOrganization>) => {
        setOrganization((prev) => ({
            ...prev,
            ...data
    }))
    }

    const updateUser = (data: Partial<OnboardingUser>) => {
        setUser((prev) => ({
            ...prev,
            ...data
        }))
    }


    return (
        <OnboardingContext.Provider
        value={{
            organization,
            user,
            updateOrganization,
            updateUser,
        }}
        >
            {children}
        </OnboardingContext.Provider>
    )
}

