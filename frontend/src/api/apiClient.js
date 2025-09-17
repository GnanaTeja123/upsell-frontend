import axios from 'axios';

// The base URL for our backend API
const API_URL = 'https://upsell-backend-2nh7.onrender.com';

// Export the configured client so other parts of the app can use it
export const apiClient = axios.create({
  baseURL: API_URL,
});

/**
 * Uploads a customer data CSV, tells the backend to process it, and returns a fileId.
 * @param {File} file - The CSV file to be processed.
 * @returns {Promise} - A promise that resolves with the fileId.
 */
export const uploadAndProcessFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);

  return apiClient.post('/upload-and-process', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

};
