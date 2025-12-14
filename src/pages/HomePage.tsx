import { useEffect, useState } from 'react';
import './HomePage.css'
import { useNavigate } from 'react-router-dom';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}


const HomePage: React.FC = () => {
    const [user, setUser] = useState<User[]>([]);
    const [loading, setLoding] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    //(userId: number)พารามิเตอร์
    const handleUserClick = (userId: number) => {
        navigate(`/user/${userId}`);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoding(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/users')

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            console.log(data);
            setUser(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        }
    };

    return (
        <div>
            
            {user.map((user) => (
                <div key={user.id}
                    className="caed-user" onClick={() => handleUserClick(user.id)}>
                    <p>id:{user.id}</p>
                    <p>name: {user.email}</p>
                    <p>username: {user.username} </p>
                    <p>email: {user.email}</p>
                    <p>phone: {user.phone}</p>
                    <p>website: {user.website}</p>
                </div>
            ))}
        </div>

    )

}

export default HomePage;