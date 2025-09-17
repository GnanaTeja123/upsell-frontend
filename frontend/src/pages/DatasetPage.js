import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { apiClient } from '../api/apiClient';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const DatasetPage = () => {
    const { fileId } = useData();
    const [distributions, setDistributions] = useState(null);

    useEffect(() => {
        if (fileId) {
            const fetchDistributions = async () => {
                const response = await apiClient.get(`/${fileId}/dataset-distributions`);
                setDistributions(response.data);
            };
            fetchDistributions();
        }
    }, [fileId]);

    if (!fileId) return <div className="glass-card">Please upload a dataset on the "Analyze Data" page first.</div>;
    if (!distributions) return <div className="glass-card">Loading dataset visualizations...</div>;

    return (
        <div className="dashboard-grid">
            <div className="grid-item glass-card full-width">
                <h3>Column Information</h3>
                <pre style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '5px' }}>
                    <code>{distributions.info}</code>
                </pre>
            </div>
             <div className="grid-item glass-card span-2">
                <h3>Satisfaction Score Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={distributions.satisfaction_dist}>
                        <XAxis dataKey="satisfaction_score" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Bar dataKey="count" fill="rgba(59, 130, 246, 0.8)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
             <div className="grid-item glass-card span-2">
                <h3>Complaints Distribution</h3>
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={distributions.complaints_dist}>
                        <XAxis dataKey="complaints" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Bar dataKey="count" fill="rgba(239, 68, 68, 0.8)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
export default DatasetPage;