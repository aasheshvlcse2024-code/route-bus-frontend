import React, { useState, useEffect } from 'react';

import {
    getAllRoutes,
    addRoute,
    updateRoute,
    deleteRoute
} from '../services/routeService';

function RouteManagement() {

    const [route, setRoute] = useState({
        source: '',
        destination: '',
        distance: ''
    });

    const [routes, setRoutes] = useState([]);
    const [editId, setEditId] = useState(null);

    // Get all routes
    const fetchRoutes = async () => {
        try {
            const response = await getAllRoutes();
            setRoutes(response.data);
        } catch (error) {
            console.error(error);
            alert('Unable to load routes');
        }
    };

    useEffect(() => {
        fetchRoutes();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setRoute({
            ...route,
            [e.target.name]: e.target.value
        });
    };

    // Add or update route
    const handleSubmit = async (e) => {
        e.preventDefault();

        const routeData = {
            source: route.source,
            destination: route.destination,
            distance: Number(route.distance)
        };

        try {

            if (editId === null) {
                await addRoute(routeData);
                alert('Route added successfully');
            } else {
                await updateRoute(editId, routeData);
                alert('Route updated successfully');
            }

            setRoute({
                source: '',
                destination: '',
                distance: ''
            });

            setEditId(null);

            await fetchRoutes();

        } catch (error) {
            console.error(error);
            alert('Operation failed');
        }
    };

    // Edit route
    const handleEdit = (r) => {
        setRoute({
            source: r.source,
            destination: r.destination,
            distance: r.distance
        });

        setEditId(r.id);
    };

    // Delete route
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this route?'
        );

        if (confirmDelete) {
            try {
                await deleteRoute(id);
                alert('Route deleted successfully');
                await fetchRoutes();

            } catch (error) {
                console.error(error);
                alert('Unable to delete route');
            }
        }
    };

    return (
        <div className="bus-container">

            <h1>Route Management</h1>

            <form onSubmit={handleSubmit} className="bus-form">

                <input
                    type="text"
                    name="source"
                    placeholder="Source"
                    value={route.source}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="destination"
                    placeholder="Destination"
                    value={route.destination}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="distance"
                    placeholder="Distance (KM)"
                    value={route.distance}
                    onChange={handleChange}
                    min="0.1"
                    step="0.1"
                    required
                />

                <button type="submit">
                    {editId === null ? 'Add Route' : 'Update Route'}
                </button>

            </form>

            <h2>Route Details</h2>

            <table className="bus-table">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Source</th>
                        <th>Destination</th>
                        <th>Distance (KM)</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {routes.map((r) => (

                        <tr key={r.id}>

                            <td>{r.id}</td>
                            <td>{r.source}</td>
                            <td>{r.destination}</td>
                            <td>{r.distance}</td>

                            <td>
                                <button onClick={() => handleEdit(r)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(r.id)}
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

export default RouteManagement;