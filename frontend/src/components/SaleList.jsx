import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function SaleList() {
    const [sales, setSales] = useState([]);

    useEffect(() => {
        fetchSales();
    }, []);

    const fetchSales = () => {
        api.get('/sales')
            .then(res => setSales(res.data))
            .catch(err => console.error(err));
    };

    const cancelSale = (id) => {
        if (window.confirm("Are you sure you want to cancel this sale? Stock will be restored.")) {
            api.delete(`/sales/${id}`)
                .then(() => fetchSales())
                .catch(err => console.error(err));
        }
    };

    return (
        <div>
            <h2>Sales Records</h2>
            <Link to="/sales/new" className="btn btn-primary mb-3">Record New Sale</Link>
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Laptop</th>
                        <th>Quantity</th>
                        <th>Total Price</th>
                        <th>Sale Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map(sale => (
                        <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.laptop ? `${sale.laptop.brand} ${sale.laptop.model}` : 'N/A'}</td>
                            <td>{sale.quantity}</td>
                            <td>{sale.totalPrice}</td>
                            <td>{sale.saleDate}</td>
                            <td>
                                <button onClick={() => cancelSale(sale.id)} className="btn btn-danger btn-sm">Cancel Sale</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default SaleList;
