import { useState } from 'react';
import { uploadFile } from '../services/api';

const UploadForm = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setError(null);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const selectedFile = files[0];
      if (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Please select a CSV file only.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const response = await uploadFile(file);
      onUpload(response.data);
      setFile(null);
    } catch (error) {
      console.error('Upload failed:', error);
      const errorMsg = error.response?.data?.detail || error.message || 'Upload failed. Please try again.';
      setError(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div
        style={{
          border: `2px dashed ${dragActive ? '#007bff' : error ? '#dc3545' : '#dee2e6'}`,
          borderRadius: '8px',
          padding: '40px 20px',
          textAlign: 'center',
          backgroundColor: dragActive ? '#f8f9ff' : error ? '#fff5f5' : '#f8f9fa',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          position: 'relative'
        }}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div style={{ fontSize: '48px', marginBottom: '15px' }}>
          {uploading ? '⏳' : file ? '📄' : '📁'}
        </div>

        {uploading ? (
          <div>
            <h4 style={{ color: '#007bff', margin: '0 0 10px 0' }}>Analyzing...</h4>
            <div style={{
              width: '100%',
              height: '4px',
              backgroundColor: '#e9ecef',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#007bff',
                animation: 'loading 2s ease-in-out infinite'
              }}></div>
            </div>
          </div>
        ) : file ? (
          <div>
            <h4 style={{ color: '#28a745', margin: '0 0 10px 0' }}>File Selected</h4>
            <p style={{ margin: '0', color: '#6c757d' }}>
              📄 {file.name} ({(file.size / 1024).toFixed(1)} KB)
            </p>
          </div>
        ) : (
          <div>
            <h4 style={{ margin: '0 0 10px 0', color: '#495057' }}>
              Drop CSV file here or click to browse
            </h4>
            <p style={{ margin: '0', color: '#6c757d', fontSize: '14px' }}>
              Supports .csv files with transaction data
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={!file || uploading}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: (!file || uploading) ? '#6c757d' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: (!file || uploading) ? 'not-allowed' : 'pointer',
          marginTop: '15px',
          transition: 'background-color 0.2s'
        }}
        onMouseEnter={(e) => {
          if (file && !uploading) e.target.style.backgroundColor = '#0056b3';
        }}
        onMouseLeave={(e) => {
          if (file && !uploading) e.target.style.backgroundColor = '#007bff';
        }}
      >
        {uploading ? '🔄 Processing...' : '🚀 Analyze Transactions'}
      </button>

      {error && (
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          color: '#721c24'
        }}>
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      <style>
        {`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
      </style>
    </form>
  );
};

export default UploadForm;