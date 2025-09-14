import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Welcome to the Deluxe Admin</h1>
            <p>Please log in to access the admin features.</p>
            <Link to="/login">Login with Google</Link>
        </div>
    );
};

export default Home;