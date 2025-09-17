import React from 'react';
import { useData } from '../context/DataContext';

const AnalyzeDataPage = () => {
    const { fileId, fileName, isLoading, error, handleFileUpload } = useData();
    return (
        <div id="analyze-page">
            <div className="upload-section glass-card">
                <i className="fas fa-cloud-upload-alt upload-icon"></i>
                <h2>Upload & Analyze Dataset</h2>
                <p className="upload-instructions">Select your customer CSV file to begin the analysis. The system will process the data and generate predictive insights across the dashboard.</p>
                <div className="file-input-wrapper">
                    <input type="file" id="csvUploader" onChange={(e) => handleFileUpload(e.target.files[0])} accept=".csv" disabled={isLoading} />
                    <label htmlFor="csvUploader" className="glass-button">{isLoading ? 'Processing...' : 'Choose File'}</label>
                </div>
                {fileName && !isLoading && !error && <p className="status-text success">Successfully processed: <strong>{fileName}</strong></p>}
                {isLoading && <p className="status-text in-progress">Analyzing: <strong>{fileName}</strong>... Please wait.</p>}
                {error && <p className="status-text error">Error: {error}</p>}
            </div>
            {fileId && !isLoading && (
                 <div className="glass-card analysis-complete-card">
                    <i className="fas fa-check-circle"></i><h2>Analysis Complete</h2>
                    <p>Your dataset has been successfully analyzed. You can now explore the updated insights by navigating to the other pages.</p>
                </div>
            )}
        </div>
    );
};
export default AnalyzeDataPage;