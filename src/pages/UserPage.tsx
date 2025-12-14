import { useEffect, useState } from 'react';
import './HomePage.css'
import { useNavigate, useParams } from 'react-router-dom';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    },
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}


const UserPage: React.FC = () => {

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoding] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        fetchUser();
    }, [id]);

    const fetchUser = async () => {
        try {
            setLoding(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/users/' + id);

            if (!response.ok) {
                throw new Error('User not found');
            }

            const data = await response.json();
            console.log(data);
            setUser(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoding(false);
        }
    };

    return (
        <div>
            <div className="caed-user">
                <p>id:{user?.id}</p>
                <p>name: {user?.email}</p>
                <p>username: {user?.username} </p>
                <p>email: {user?.email}</p>
                <p>phone: {user?.phone}</p>
                <p>website: {user?.website}</p>
            </div>
        </div>


    )

}

export default UserPage;