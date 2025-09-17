import React, { useState } from 'react';

// --- Static Data for All Models ---
const modelsData = {
    "Random Forest": {
        description: "A powerful ensemble model that builds multiple decision trees and merges them to get a more accurate and stable prediction. It excels at handling complex data with minimal preprocessing.",
        performance: {
            accuracy: 0.88, precision: 0.91, recall: 0.85, f1_score: 0.88,
            confusion_matrix: [[180, 20], [30, 170]]
        }
    },
    "Logistic Regression": {
        description: "A classic, interpretable model that serves as a great baseline. It's fast, efficient, and clearly shows the relationship between customer attributes and the likelihood of an upsell.",
        performance: {
            accuracy: 0.82, precision: 0.85, recall: 0.78, f1_score: 0.81,
            confusion_matrix: [[175, 25], [45, 155]]
        }
    },
    "XGBoost": {
        description: "A highly optimized gradient boosting algorithm known for exceptional performance. It builds models sequentially, with each new model correcting the errors of the previous one.",
        performance: {
            accuracy: 0.91, precision: 0.93, recall: 0.88, f1_score: 0.90,
            confusion_matrix: [[185, 15], [24, 176]]
        }
    }
};

// --- Reusable Visual Components ---
const ConfusionMatrix = ({ matrix, labels }) => (
    <div className="confusion-matrix">
        <div></div><div className="matrix-label">Predicted {labels[0]}</div><div className="matrix-label">Predicted {labels[1]}</div>
        <div className="matrix-label">Actual {labels[0]}</div>
        <div className="matrix-cell true-neg">{matrix[0][0]}</div><div className="matrix-cell false-pos">{matrix[0][1]}</div>
        <div className="matrix-label">Actual {labels[1]}</div>
        <div className="matrix-cell false-neg">{matrix[1][0]}</div><div className="matrix-cell true-pos">{matrix[1][1]}</div>
    </div>
);

const UnsupervisedCard = ({ title, icon, whatItDoes, whyItsUsed }) => (
    <div className="glass-card unsupervised-card">
        <h4><i className={icon}></i> {title}</h4>
        <div className="unsupervised-content">
            <p><strong>What it does:</strong> {whatItDoes}</p>
            <p><strong>Why it's used:</strong> {whyItsUsed}</p>
        </div>
    </div>
);

const FeatureCard = ({ feature, description }) => (
    <div className="glass-card feature-card">
        <h4>{feature}</h4>
        <p>{description}</p>
    </div>
);

// --- Main Page Component ---
const ModelsPage = () => {
    const [activeModel, setActiveModel] = useState("Random Forest");
    const activeModelData = modelsData[activeModel];

    return (
        <div id="models-page-partitioned">
            {/* Supervised Learning Partition */}
            <div className="partition supervised-partition">
                <div className="glass-card">
                    <h2>Supervised Learning</h2>
                    <p className="partition-description">
                        These models are trained on historical data to predict a specific outcome—in this case, whether a customer will accept an upsell offer.
                    </p>
                    <div className="model-tabs">
                        {Object.keys(modelsData).map(name => (
                            <button key={name} onClick={() => setActiveModel(name)} className={activeModel === name ? 'active' : ''}>
                                {name}
                            </button>
                        ))}
                    </div>
                    {activeModelData && (
                        <div className="model-details">
                            <h3>{activeModel}</h3>
                            <p className="model-why"><strong>Why this model?</strong> {activeModelData.description}</p>
                            <h4>Model Performance</h4>
                            <div className="performance-metrics">
                                <p><strong>Accuracy:</strong> {(activeModelData.performance.accuracy * 100).toFixed(2)}%</p>
                                <p><strong>Precision:</strong> {(activeModelData.performance.precision * 100).toFixed(2)}%</p>
                                <p><strong>Recall:</strong> {(activeModelData.performance.recall * 100).toFixed(2)}%</p>
                                <p><strong>F1-Score:</strong> {(activeModelData.performance.f1_score * 100).toFixed(2)}%</p>
                            </div>
                            <h4 style={{marginTop: '20px'}}>Confusion Matrix</h4>
                            <ConfusionMatrix matrix={activeModelData.performance.confusion_matrix} labels={['No Upsell', 'Upsell']} />
                        </div>
                    )}
                </div>
            </div>

            {/* Feature Engineering Partition */}
            <div className="partition feature-partition">
                <div className="glass-card">
                    <h2>Feature Engineering</h2>
                    <p className="partition-description">
                        Feature engineering transforms raw data into meaningful inputs for models. These derived attributes capture customer behavior and improve predictive accuracy.
                    </p>
                    <div className="feature-grid">
                        <FeatureCard 
                            feature="Total Calls" 
                            description="Total number of calls made by the customer, indicating engagement level." 
                        />
                        <FeatureCard 
                            feature="Average Call Duration" 
                            description="Average time spent on calls, reflecting customer interest." 
                        />
                        <FeatureCard 
                            feature="Recency" 
                            description="Number of days since the customer's last interaction—lower recency may indicate stronger upsell chances." 
                        />
                        <FeatureCard 
                            feature="Complaint Ratio" 
                            description="Ratio of complaints to total calls, showing customer satisfaction." 
                        />
                        <FeatureCard 
                            feature="Purchase Count" 
                            description="Total purchases made, showing customer loyalty." 
                        />
                        <FeatureCard 
                            feature="Upsell History Flag" 
                            description="Binary indicator whether the customer accepted previous upsell offers." 
                        />
                    </div>
                </div>
            </div>

            {/* Unsupervised Learning Partition */}
            <div className="partition unsupervised-partition">
                <div className="glass-card">
                    <h2>Unsupervised Learning & Preprocessing</h2>
                    <p className="partition-description">
                        These techniques are used to prepare the data and discover natural patterns without relying on a pre-defined outcome.
                    </p>
                    <div className="unsupervised-grid">
                        <UnsupervisedCard 
                            title="Standard Scaler"
                            icon="fas fa-arrows-alt-h"
                            whatItDoes="Rescales numerical data (like 'total_spent') to have a mean of 0 and a standard deviation of 1."
                            whyItsUsed="Prevents features with large numerical ranges from dominating the learning process."
                        />
                         <UnsupervisedCard 
                            title="One-Hot Encoder"
                            icon="fas fa-code-branch"
                            whatItDoes="Converts categorical text data (like 'income_level') into a numerical format by creating binary columns."
                            whyItsUsed="Allows machine learning models to use categorical features effectively."
                        />
                        <UnsupervisedCard 
                            title="K-Means Clustering"
                            icon="fas fa-users-cog"
                            whatItDoes="Groups customers into 3 clusters based on feature similarity."
                            whyItsUsed="Helps segment customers into High, Medium, and Low Upsell Potential groups."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModelsPage;
