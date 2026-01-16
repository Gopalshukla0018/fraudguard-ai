import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, Download, RefreshCw } from 'lucide-react';

const BulkDetector = () => {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setResults(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/bulk-predict', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.status === 'success') {
        setResults(data.data);
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 bg-gray-50 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-4xl font-extrabold text-gray-900">Bulk Fraud Scanner</h1>
          <p className="text-lg text-gray-600">Upload a CSV file to analyze thousands of transactions instantly.</p>
        </div>

        {/* Upload Card */}
        <div className="mb-10 overflow-hidden bg-white border border-gray-100 shadow-xl rounded-2xl">
          <div className="p-8 text-center md:p-12">
            
            <div className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all ${file ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}>
              <Upload size={64} className={`mb-4 ${file ? 'text-blue-600' : 'text-gray-400'}`} />
              
              <div className="space-y-2">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="inline-block px-6 py-2 font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
                    {file ? 'Change File' : 'Select CSV File'}
                  </span>
                  <input id="file-upload" type="file" accept=".csv" className="hidden" onChange={handleFileChange} />
                </label>
                <p className="mt-2 text-sm text-gray-500">
                  {file ? <span className="font-semibold text-blue-800">{file.name}</span> : "Supported format: .csv only"}
                </p>
              </div>
            </div>

            {error && (
              <div className="flex items-center justify-center gap-2 px-4 py-3 mt-6 text-red-700 bg-red-100 border border-red-200 rounded-lg">
                <AlertTriangle size={20} />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={loading || !file}
              className={`mt-8 w-full md:w-auto px-10 py-4 rounded-xl font-bold text-lg shadow-lg transition transform flex items-center justify-center gap-3 mx-auto
                ${loading || !file 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:scale-105 hover:shadow-blue-500/30'}`}
            >
              {loading ? (
                <> <RefreshCw className="animate-spin" /> Processing... </>
              ) : (
                <> <FileText /> Scan File Now </>
              )}
            </button>

          </div>
        </div>

        {/* Results Section */}
        {results && (
          <div className="overflow-hidden bg-white border border-gray-100 shadow-xl rounded-2xl animate-fade-in-up">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-gray-50">
              <h3 className="flex items-center gap-2 text-xl font-bold text-gray-800">
                <CheckCircle className="text-green-500" /> 
                Analysis Results ({results.length})
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs tracking-wider text-gray-600 uppercase bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 font-bold">ID</th>
                    <th className="px-6 py-4 font-bold">Type</th>
                    <th className="px-6 py-4 font-bold">Amount</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {results.map((item, index) => (
                    <tr key={index} className="transition duration-150 hover:bg-blue-50">
                      <td className="px-6 py-4 font-medium text-gray-600">#{item.id}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                        <span className="px-2 py-1 text-xs bg-gray-200 rounded">{item.type}</span>
                      </td>
                      <td className="px-6 py-4 font-mono text-gray-800">₹{item.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                          item.result === 'Fraud' 
                            ? 'bg-red-50 text-red-700 border-red-200' 
                            : 'bg-green-50 text-green-700 border-green-200'
                        }`}>
                          {item.result === 'Fraud' ? <AlertTriangle size={12} /> : <CheckCircle size={12} />}
                          {item.result.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {results.length === 0 && (
               <div className="p-8 text-center text-gray-500">No transactions found in file.</div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default BulkDetector;