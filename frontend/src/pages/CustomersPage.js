import React from 'react';
import { 
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';

// --- Static Mock Data for Visualizations ---
const demographicsData = {
    gender_dist: [
        { gender: 'Female', count: 950 },
        { gender: 'Male', count: 780 },
        { gender: 'Other', count: 70 },
    ],
    income_dist: [
        { income_level: 'Low', count: 450 },
        { income_level: 'Medium', count: 950 },
        { income_level: 'High', count: 400 },
    ],
    age_dist: [
        { age_group: '18-30', count: 550 },
        { age_group: '31-45', count: 680 },
        { age_group: '46-60', count: 420 },
        { age_group: '60+', count: 150 },
    ],
    tenure_dist: [
        { tenure_group: '0-2 years', count: 300 },
        { tenure_group: '2-5 years', count: 750 },
        { tenure_group: '5-10 years', count: 600 },
        { tenure_group: '10+ years', count: 150 },
    ]
};

const GENDER_COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

// --- Main Page Component ---
const CustomersPage = () => {
    return (
        <div className="dashboard-grid">
            <div className="grid-item glass-card full-width">
                <h2>Customer Demographics</h2>
                <p className="partition-description">
                    This section provides a visual breakdown of a sample customer base across key demographic categories. Understanding these segments is crucial for effective targeting and personalization.
                </p>
            </div>
            
            <div className="grid-item glass-card span-2">
                <h3>Gender Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={demographicsData.gender_dist} dataKey="count" nameKey="gender" label>
                            {demographicsData.gender_dist.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="grid-item glass-card span-2">
                <h3>Income Level Distribution</h3>
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={demographicsData.income_dist}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="income_level" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Bar dataKey="count" fill="rgba(139, 92, 246, 0.8)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid-item glass-card span-2">
                <h3>Age Group Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={demographicsData.age_dist}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="age_group" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Bar dataKey="count" fill="rgba(239, 68, 68, 0.8)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid-item glass-card span-2">
                <h3>Customer Tenure (in years)</h3>
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={demographicsData.tenure_dist}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="tenure_group" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} />
                        <Bar dataKey="count" fill="rgba(6, 182, 212, 0.8)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
export default CustomersPage;