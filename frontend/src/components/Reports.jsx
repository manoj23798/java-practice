import React, { useEffect, useState } from 'react';
import api from '../api';

function Reports() {
    const [reportType, setReportType] = useState('ending-stock');
    const [data, setData] = useState({ reportTitle: '', laptops: [] });

    useEffect(() => {
        api.get(`/reports/${reportType}`)
            .then(res => setData(res.data))
            .catch(err => console.error(err));
    }, [reportType]);

    return (
        <div>
            <h2>Reports</h2>
            <div className="btn-group mb-3">
                <button className={`btn btn-${reportType === 'ending-stock' ? 'primary' : 'outline-primary'}`}
                    onClick={() => setReportType('ending-stock')}>Ending Stock</button>
                <button className={`btn btn-${reportType === 'opening-stock' ? 'primary' : 'outline-primary'}`}
                    onClick={() => setReportType('opening-stock')}>Opening Stock (Next Day)</button>
            </div>

            <h3>{data.reportTitle}</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Stock Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {data.laptops.map(l => (
                        <tr key={l.id}>
                            <td>{l.brand}</td>
                            <td>{l.model}</td>
                            <td className={l.stockQuantity < 5 ? 'text-danger fw-bold' : ''}>{l.stockQuantity}</td>
                            <td>{l.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Reports;
