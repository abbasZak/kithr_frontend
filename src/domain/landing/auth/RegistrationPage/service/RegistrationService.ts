import api from '@/services/api.ts'
import type {
    CreateUserWithOrgPayload,
    CreatedUserWithOrgResponse,
} from '../type/RegistrationType';

export const createAccount = async (
    userPayload: CreateUserWithOrgPayload
): Promise<CreatedUserWithOrgResponse> => {
    const response = await api.post<CreatedUserWithOrgResponse>('/auth', userPayload);
    return response.data;
}


