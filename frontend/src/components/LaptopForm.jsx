import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

function LaptopForm() {
    const [laptop, setLaptop] = useState({
        brand: '',
        model: '',
        stockQuantity: '',
        price: '',
        createdDate: ''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            api.get(`/laptops/${id}`)
                .then(res => setLaptop(res.data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleChange = (e) => {
        setLaptop({ ...laptop, [e.target.name]: e.target.value });
    };

    const validate = () => {
        let tempErrors = {};
        const alphaNumeric = /^[a-zA-Z0-9\s]+$/;

        if (!laptop.brand.match(alphaNumeric)) tempErrors.brand = "Brand must be Alpha Numeric only";
        if (!laptop.model.match(alphaNumeric)) tempErrors.model = "Model must be Alpha Numeric only";
        if (!laptop.stockQuantity || laptop.stockQuantity < 0) tempErrors.stockQuantity = "Valid numeric stock required";
        if (!laptop.price || laptop.price <= 0) tempErrors.price = "Valid price required";
        if (!laptop.createdDate) tempErrors.createdDate = "Date required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const request = id ? api.put(`/laptops/${id}`, laptop) : api.post('/laptops', laptop);

        request.then(() => navigate('/laptops'))
            .catch(err => console.error(err));
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
                <div className="card-custom">
                    <h2 className="page-title mb-4">{id ? 'Edit Laptop' : 'Add New Device'}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="form-label">Brand</label>
                            <input
                                name="brand"
                                value={laptop.brand}
                                onChange={handleChange}
                                className={`form-control ${errors.brand ? 'is-invalid' : ''}`}
                                placeholder="e.g. Dell, Apple"
                            />
                            {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Model</label>
                            <input
                                name="model"
                                value={laptop.model}
                                onChange={handleChange}
                                className={`form-control ${errors.model ? 'is-invalid' : ''}`}
                                placeholder="e.g. XPS 13"
                            />
                            {errors.model && <div className="invalid-feedback">{errors.model}</div>}
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-4">
                                <label className="form-label">Stock Quantity</label>
                                <input
                                    type="number"
                                    name="stockQuantity"
                                    value={laptop.stockQuantity}
                                    onChange={handleChange}
                                    className={`form-control ${errors.stockQuantity ? 'is-invalid' : ''}`}
                                />
                                {errors.stockQuantity && <div className="invalid-feedback">{errors.stockQuantity}</div>}
                            </div>

                            <div className="col-md-6 mb-4">
                                <label className="form-label">Price</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={laptop.price}
                                    onChange={handleChange}
                                    className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                                    placeholder="0.00"
                                />
                                {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Created Date</label>
                            <input
                                type="date"
                                name="createdDate"
                                value={laptop.createdDate}
                                onChange={handleChange}
                                className={`form-control ${errors.createdDate ? 'is-invalid' : ''}`}
                            />
                            {errors.createdDate && <div className="invalid-feedback">{errors.createdDate}</div>}
                        </div>

                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-light" onClick={() => navigate('/laptops')}>Cancel</button>
                            <button type="submit" className="btn btn-primary px-4">Save Details</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LaptopForm;
