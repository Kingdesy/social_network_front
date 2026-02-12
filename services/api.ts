import { apiBaseUrl } from '../config';

export interface ApiUser{
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
}
export interface ApiResponse<T> {
    users?: T[];
    totalCount?: number;
}

export const fetchUsers = async (): Promise<ApiResponse<ApiUser>> => {
    const url = `${apiBaseUrl}/users`;
    try {
        console.log(`Fetching users from ${url}`);
        const response = await fetch(url,{
            method: 'GET',            
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log('Fetched users:', data);
        if (Array.isArray(data)) {
            return { users: data, totalCount: data.length };
        }
        return data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
}