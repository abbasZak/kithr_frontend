import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom';
import { OnboardingProvider } from './context/OnboardingContext.tsx';
import { AuthProvider } from './context/AuthContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <OnboardingProvider>
        <AuthProvider>
            <App />
        </AuthProvider>
        
      </OnboardingProvider>
    </BrowserRouter>
    
  </StrictMode>,
)
