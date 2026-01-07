import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function LaptopList() {
    const [laptops, setLaptops] = useState([]);

    useEffect(() => {
        fetchLaptops();
    }, []);

    const fetchLaptops = () => {
        api.get('/laptops')
            .then(res => setLaptops(res.data))
            .catch(err => console.error(err));
    };

    const deleteLaptop = (id) => {
        if (window.confirm("Are you sure?")) {
            api.delete(`/laptops/${id}`)
                .then(() => fetchLaptops())
                .catch(err => console.error(err));
        }
    };

    return (
        <div>
            <h2>Stock Details</h2>
            <Link to="/laptops/new" className="btn btn-primary mb-3">Add New Laptop</Link>
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Created Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {laptops.map(laptop => (
                        <tr key={laptop.id}>
                            <td>{laptop.id}</td>
                            <td>{laptop.brand}</td>
                            <td>{laptop.model}</td>
                            <td>{laptop.stockQuantity}</td>
                            <td>{laptop.price}</td>
                            <td>{laptop.createdDate}</td>
                            <td>
                                <Link to={`/laptops/edit/${laptop.id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
                                <button onClick={() => deleteLaptop(laptop.id)} className="btn btn-danger btn-sm">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default LaptopList;
