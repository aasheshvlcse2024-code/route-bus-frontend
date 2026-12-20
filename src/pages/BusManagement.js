import React, { useState, useEffect } from 'react';

import {
    getAllBuses,
    addBus,
    updateBus,
    deleteBus
} from '../services/busService';

import './BusManagement.css';

function BusManagement() {

    const [bus, setBus] = useState({
        busName: '',
        busNumber: '',
        busType: '',
        totalSeats: ''
    });

    const [buses, setBuses] = useState([]);

    const [editId, setEditId] = useState(null);

    // Load all buses
    const fetchBuses = async () => {
        try {
            const response = await getAllBuses();
            setBuses(response.data);
        } catch (error) {
            console.error(error);
            alert('Unable to load buses');
        }
    };

    // Load buses when page opens
    useEffect(() => {
        fetchBuses();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setBus({
            ...bus,
            [e.target.name]: e.target.value
        });
    };

    // Add or Update bus
    const handleSubmit = async (e) => {
        e.preventDefault();

        const busData = {
            ...bus,
            totalSeats: Number(bus.totalSeats)
        };

        try {

            if (editId === null) {

                await addBus(busData);
                alert('Bus added successfully');

            } else {

                await updateBus(editId, busData);
                alert('Bus updated successfully');

            }

            setBus({
                busName: '',
                busNumber: '',
                busType: '',
                totalSeats: ''
            });

            setEditId(null);

            fetchBuses();

        } catch (error) {
            console.error(error);
            alert('Operation failed');
        }
    };

    // Edit bus
    const handleEdit = (b) => {

        setBus({
            busName: b.busName,
            busNumber: b.busNumber,
            busType: b.busType,
            totalSeats: b.totalSeats
        });

        setEditId(b.id);
    };

    // Delete bus
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this bus?'
        );

        if (confirmDelete) {

            try {

                await deleteBus(id);

                alert('Bus deleted successfully');

                fetchBuses();

            } catch (error) {
                console.error(error);
                alert('Unable to delete bus');
            }
        }
    };

    return (

        <div className="bus-container">

            <h1>Bus Management</h1>

            <form onSubmit={handleSubmit} className="bus-form">

                <input
                    type="text"
                    name="busName"
                    placeholder="Bus Name"
                    value={bus.busName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="busNumber"
                    placeholder="Bus Number"
                    value={bus.busNumber}
                    onChange={handleChange}
                    required
                />

                <select
                    name="busType"
                    value={bus.busType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Bus Type</option>
                    <option value="AC">AC</option>
                    <option value="Non-AC">Non-AC</option>
                    <option value="Sleeper">Sleeper</option>
                </select>

                <input
                    type="number"
                    name="totalSeats"
                    placeholder="Total Seats"
                    value={bus.totalSeats}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <button type="submit">

                    {editId === null ? 'Add Bus' : 'Update Bus'}

                </button>

            </form>

            <h2>Bus Details</h2>

            <table className="bus-table">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Bus Name</th>
                        <th>Bus Number</th>
                        <th>Bus Type</th>
                        <th>Total Seats</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {buses.map((b) => (

                        <tr key={b.id}>

                            <td>{b.id}</td>
                            <td>{b.busName}</td>
                            <td>{b.busNumber}</td>
                            <td>{b.busType}</td>
                            <td>{b.totalSeats}</td>

                            <td>

                                <button
                                    onClick={() => handleEdit(b)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(b.id)}
                                    className="delete-btn"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default BusManagement;