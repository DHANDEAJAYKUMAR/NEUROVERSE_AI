import { useCallback } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react'
import { API_URL } from '../config'

// Talks to our Express server. Every request carries the Clerk login token.
export const useApi = () => {
    const { getToken } = useAuth()

    return useCallback(async (method, path, data) => {
        try {
            const headers = { Authorization: `Bearer ${await getToken()}` }
            const response = await axios({ method, url: API_URL + path, data, headers, timeout: 65 * 1000 })
            return response.data
        } catch (error) {
            // Our server always sends a clear message. If there is no answer at all, say that.
            const message = error.response?.data?.message || 'The server is not answering. Check your internet and try again.'
            throw Object.assign(new Error(message), { status: error.response?.status })
        }
    }, [getToken])
}
