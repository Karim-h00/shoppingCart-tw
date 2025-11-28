import { useMutation } from '@tanstack/react-query'
import { api } from '../services'
import { type LoginCredentials } from '../types'

export function useLogin(){
    return useMutation({
        mutationFn: (credentials: LoginCredentials) => api.login(credentials),
    })
}