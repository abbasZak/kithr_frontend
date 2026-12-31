import { createContext, useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { User } from '@/config/globalTypes/KithrType';
import api from '@/services/api.ts';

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

    // An organization admin can change someone's access at any time. Checking again
    // when they come back to the tab means they don't have to sign in again.
    useEffect(() => {
        if (!token) return;
        let active = true;

        const refreshUser = async () => {
            try {
                const { data } = await api.get<{ user: User }>('/auth/session');
                if (!active) return;
                sessionStorage.setItem('authUser', JSON.stringify(data.user));
                setUser(data.user);
            } catch (error) {
                if (!active) return;
                // The API no longer accepts this login, for example because they left
                if (axios.isAxiosError<{ message?: string }>(error) && error.response?.status === 401) {
                    logOut();
                    toast.error(error.response.data?.message ?? 'Please sign in again.');
                    navigate('/login', { replace: true });
                    return;
                }
                // Keep the access we know about; the API checks every request anyway
                console.error('Unable to refresh the session', error);
            }
        };

        void refreshUser();
        window.addEventListener('focus', refreshUser);

        return () => {
            active = false;
            window.removeEventListener('focus', refreshUser);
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