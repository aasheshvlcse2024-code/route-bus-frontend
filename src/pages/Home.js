import React from 'react';

function Home() {
    return (
        <div className="home">
            <h1>Welcome to Bus Booking System</h1>

            <p>Manage your buses and routes easily.</p>

            <div className="home-cards">

                <div className="card">
                    <h2>Bus Management</h2>
                    <p>Add, view, update and delete buses.</p>
                </div>

                <div className="card">
                    <h2>Route Management</h2>
                    <p>Add, view, update and delete routes.</p>
                </div>

            </div>
        </div>
    );
}

export default Home;