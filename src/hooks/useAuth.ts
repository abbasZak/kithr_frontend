import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext.tsx';

const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('Auth must be inside the Authentication provider');
    }

    return context;
};

export default useAuth;
