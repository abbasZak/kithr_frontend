import { createContext } from 'react';
import type {
  OnboardingOrganization,
  OnboardingUser,
} from '@/config/globalTypes/KithrType';

interface OnboardingContextType {
  organization: OnboardingOrganization;
  user: OnboardingUser;
  updateOrganization: (data: Partial<OnboardingOrganization>) => void;
  updateUser: (data: Partial<OnboardingUser>) => void;
}

export const OnboardingContext = createContext<OnboardingContextType | null>(null);
