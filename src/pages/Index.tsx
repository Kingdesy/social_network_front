import React, {useEffect, useState} from 'react';
import { fetchUsers } from '../../services/api';

interface User{
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
}

const Index = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetchUsers()
      .then((data: any) => {
        setUsers(data.users);

      })
      .catch((err: any) => console.error('Error fetching users in Index component:', err))
      .finally(() => setLoading(false));
    }, []);
    
    if (loading) {
        return <div>Loading...</div>;
    }

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map(user => (
          <li key={user.userId}>
            {user.firstName} {user.lastName} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Index;