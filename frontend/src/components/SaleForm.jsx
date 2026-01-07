import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function SaleForm() {
    const [laptops, setLaptops] = useState([]);
    const [selectedLaptopId, setSelectedLaptopId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/laptops').then(res => setLaptops(res.data));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const laptop = laptops.find(l => l.id == selectedLaptopId);
        if (!laptop) {
            setError('Select a laptop');
            return;
        }
        if (quantity > laptop.stockQuantity) {
            setError(`Insufficient stock. Available: ${laptop.stockQuantity}`);
            return;
        }

        const sale = {
            laptop: { id: selectedLaptopId },
            quantity: quantity
        };

        api.post('/sales', sale)
            .then(() => navigate('/sales'))
            .catch(err => {
                setError(err.response?.data || 'Error recording sale');
            });
    };

    return (
        <div>
            <h2>Record Sale</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Laptop</label>
                    <select className="form-select" value={selectedLaptopId} onChange={e => setSelectedLaptopId(e.target.value)} required>
                        <option value="">-- Select Laptop --</option>
                        {laptops.map(l => (
                            <option key={l.id} value={l.id}>
                                {l.brand} {l.model} (Stock: {l.stockQuantity})
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label>Quantity</label>
                    <input type="number" className="form-control" value={quantity} onChange={e => setQuantity(e.target.value)} required />
                </div>
                <button className="btn btn-success">Record Sale</button>
            </form>
        </div>
    );
}

export default SaleForm;
