import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { apiClient } from '../api/apiClient';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';

const SummaryCard = ({ title, value, icon, change }) => (
    <div className="glass-card summary-card">
        <div className="summary-card-header"><h3>{title}</h3><i className={icon}></i></div>
        <p className="value">{value}</p><p className="change">{change}</p>
    </div>
);

const DashboardPage = () => {
    const { fileId } = useData();
    const [pageData, setPageData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (fileId) {
            setIsLoading(true);
            const fetchData = async () => {
                try {
                    const [summaryRes, segRes, custRes, distRes] = await Promise.all([
                        apiClient.get(`/${fileId}/summary`),
                        apiClient.get(`/${fileId}/segmentation`),
                        apiClient.get(`/${fileId}/high-potential`),
                        apiClient.get(`/${fileId}/dataset-distributions`),
                    ]);
                    setPageData({
                        summary: summaryRes.data, segmentation: segRes.data,
                        customers: custRes.data, distributions: distRes.data,
                    });
                } catch (error) { console.error("Failed to fetch dashboard data:", error); }
                finally { setIsLoading(false); }
            };
            fetchData();
        } else { setIsLoading(false); }
    }, [fileId]);

    const earningsData = [
        { name: 'Jan', earnings: 4000 }, { name: 'Feb', earnings: 3000 }, { name: 'Mar', earnings: 5000 },
        { name: 'Apr', earnings: 4500 }, { name: 'May', earnings: 6000 }, { name: 'Jun', earnings: 5500 },
    ];
    const SEGMENT_COLORS = ['#00C49F', '#FFBB28', '#0088FE'];

    if (isLoading) return <div className="placeholder-page"><div className="placeholder-content glass-card"><h2>Loading Dashboard Data...</h2></div></div>;
    if (!fileId || !pageData) {
        return (
            <div className="placeholder-page">
                <div className="placeholder-content glass-card">
                    <i className="fas fa-arrow-left" style={{ fontSize: '2rem', marginBottom: '1rem' }}></i>
                    <h2>Welcome to Your Dashboard</h2>
                    <p>Please navigate to the "Analyze Data" page to upload a customer dataset to unlock your analytics.</p>
                </div>
            </div>
        );
    }
    
    return (
        <div id="dashboard-page">
            <div className="sales-cards">
                <SummaryCard title="Total Customers" value={pageData.summary.totalCustomers.toLocaleString()} icon="fas fa-users" change="All-time data" />
                <SummaryCard title="High-Potential" value={pageData.summary.highPotentialCount.toLocaleString()} icon="fas fa-star" change="Top segment" />
                <SummaryCard title="Est. Revenue" value={`$${Math.round(pageData.summary.estimatedRevenue).toLocaleString()}`} icon="fas fa-dollar-sign" change="From high-potential segment" />
                <SummaryCard title="Avg. Satisfaction" value={parseFloat(pageData.distributions.description.satisfaction_score.mean).toFixed(1)} icon="fas fa-smile" change="Across all customers" />
            </div>
            <div className="glass-card" id="level">
                <h3>Customer Satisfaction Scores</h3>
                <ResponsiveContainer width="100%" height={300}><BarChart data={pageData.distributions.satisfaction_dist}><CartesianGrid strokeDasharray="3 3" stroke="#333" /><XAxis dataKey="satisfaction_score" stroke="#888" /><YAxis stroke="#888" /><Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} /><Bar dataKey="count" fill="rgba(59, 130, 246, 0.8)" name="Number of Customers" /></BarChart></ResponsiveContainer>
            </div>
            <div className="glass-card" id="products">
                <h3>Customer Segmentation</h3>
                <ResponsiveContainer width="100%" height={300}><PieChart><Pie data={pageData.segmentation} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} label>{pageData.segmentation.map((entry, index) => <Cell key={`cell-${index}`} fill={SEGMENT_COLORS[index % SEGMENT_COLORS.length]} />)}</Pie><Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} /><Legend /></PieChart></ResponsiveContainer>
            </div>
            <div className="glass-card" id="customer">
                 <h3>High-Potential Customers</h3>
                 <div style={{ maxHeight: '250px', overflowY: 'auto' }}><table className="customer-table"><thead><tr><th>Customer ID</th><th>Likelihood</th></tr></thead><tbody>{pageData.customers.map((cust) => <tr key={cust.customer_id}><td>{cust.customer_id}</td><td><strong>{(cust.upsellLikelihood * 100).toFixed(1)}%</strong></td></tr>)}</tbody></table></div>
            </div>
            <div className="glass-card" id="earnings">
                <h3>Revenue Trend (Placeholder)</h3>
                <ResponsiveContainer width="100%" height={300}><LineChart data={earningsData}><CartesianGrid strokeDasharray="3 3" stroke="#333" /><XAxis dataKey="name" stroke="#888" /><YAxis stroke="#888" /><Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #333' }} /><Legend /><Line type="monotone" dataKey="earnings" stroke="rgba(74, 222, 128, 1)" strokeWidth={2} /></LineChart></ResponsiveContainer>
            </div>
        </div>
    );
};
export default DashboardPage;