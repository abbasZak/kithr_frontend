import { OnboardingContext } from '@/context/OnboardingContextValue.ts';
import { useContext } from 'react';

export function useOnboarding() {
    const context = useContext(OnboardingContext);

    if (!context) {
        throw new Error("useOnboarding must be inside the Onboarding provider")
    }

    return context;
}