import { createContext, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { User } from '@/config/globalTypes/KithrType';

interface AuthContextProp {
    user: User | null,
    setUser: React.Dispatch<React.SetStateAction<User | null>>
    isAuthenticated: boolean,
    setToken: React.Dispatch<React.SetStateAction<string | null>>,
    logOut: () => void

}

export const AuthContext = createContext<AuthContextProp | null>(null);

const getTokenExpirationTime = (token: string): number | null => {
    const encodedPayload = token.split('.')[1];
    if (!encodedPayload) return null;

    try {
        const base64Payload = encodedPayload.replace(/-/g, '+').replace(/_/g, '/');
        const paddedPayload = base64Payload.padEnd(
            Math.ceil(base64Payload.length / 4) * 4,
            '='
        );
        const payload: unknown = JSON.parse(atob(paddedPayload));

        if (
            typeof payload !== 'object' ||
            payload === null ||
            !('exp' in payload) ||
            typeof payload.exp !== 'number' ||
            !Number.isFinite(payload.exp)
        ) {
            return null;
        }

        return payload.exp * 1000;
    } catch {
        return null;
    }
};

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = sessionStorage.getItem("authUser");
        return savedUser ? JSON.parse(savedUser) : null
    });

    const [token, setToken] = useState(() => {
        const savedToken = sessionStorage.getItem('authToken');
        return savedToken ? savedToken : null
    })

    const isAuthenticated = !!token;

    const logOut = useCallback(() => {
        sessionStorage.removeItem('authToken');
        sessionStorage.removeItem('authUser');

        setUser(null);
        setToken(null);
    }, []);

    useEffect(() => {
        if (!token) return;

        const expiresAt = getTokenExpirationTime(token);
        if (expiresAt === null) {
            logOut();
            toast.error('Your session is invalid. Please sign in again.');
            navigate('/login', { replace: true });
            return;
        }

        const warningDelay = expiresAt - Date.now() - 5 * 60 * 1000;
        const expirationDelay = expiresAt - Date.now();

        if (expirationDelay <= 0) {
            logOut();
            toast.warning('Your session has expired. Please sign in again.');
            navigate('/login', { replace: true });
            return;
        }

        let warningTimer: number | undefined;
        if (warningDelay > 0) {
            warningTimer = window.setTimeout(() => {
                toast.warning('Your session will expire in about 5 minutes.', {
                    duration: 10000,
                    id: 'session-expiring',
                });
            }, warningDelay);
        } else {
            toast.warning('Your session will expire soon.', {
                duration: 10000,
                id: 'session-expiring',
            });
        }

        const expirationTimer = window.setTimeout(() => {
            logOut();
            toast.warning('Your session has expired. Please sign in again.');
            navigate('/login', { replace: true });
        }, expirationDelay);

        return () => {
            if (warningTimer !== undefined) window.clearTimeout(warningTimer);
            window.clearTimeout(expirationTimer);
        };
    }, [token, logOut, navigate]);

    return (
        <AuthContext.Provider
            value={{user, setUser, isAuthenticated, setToken, logOut }}
        >
            {children}
        </AuthContext.Provider>
    )
}