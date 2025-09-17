import React, { createContext, useState, useContext } from 'react';
import { uploadAndProcessFile } from '../api/apiClient';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [fileId, setFileId] = useState(null);
    const [fileName, setFileName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileUpload = async (file) => {
        setIsLoading(true);
        setError('');
        setFileId(null);
        setFileName(file.name);

        try {
            const response = await uploadAndProcessFile(file);
            setFileId(response.data.file_id);
            alert(`File "${file.name}" processed successfully! Explore the dashboard to see the insights.`);
        } catch (err) {
            const errorMessage = err.response?.data?.detail || "An unexpected error occurred.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const value = { fileId, fileName, isLoading, error, handleFileUpload };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};