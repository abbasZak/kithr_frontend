import {type LoginPayload, type LoginResponse} from '../type/LoginType.ts';
import api  from '@/services/api.ts' 

export const LoginUser = async (payload: LoginPayload): 
Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', payload)        
    return response.data;
}