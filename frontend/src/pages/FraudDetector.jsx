import React, { useState } from "react";
import axios from "axios";

function FraudDetector() {
  const [formData, setFormData] = useState({
    type: "online",
    amount: "",
    old_balance: "",
    new_balance: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [detectionMethod, setDetectionMethod] = useState(""); // To show detection source

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Reset result if user changes input
    if (result) setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setDetectionMethod("");

    try {
      // Validate inputs
      if (!formData.amount || !formData.old_balance || !formData.new_balance) {
        setError("Please fill all the fields");
        setLoading(false);
        return;
      }

      // Parse values for calculation
      const amount = parseFloat(formData.amount);
      const oldBal = parseFloat(formData.old_balance);
      const newBal = parseFloat(formData.new_balance);

      // Instant Fraud Detection
      if (Math.abs((oldBal - amount) - newBal) > 1.0) {
        // Fake a small delay 
        setTimeout(() => {
          setResult({
            prediction: "Fraud",
            confidence: 100
          });
          setDetectionMethod("Math Rule (Instant Check)");
          setLoading(false);
        }, 600);
        return; 
      }

      // Send request to Backend Only if Math is Ok
      const response = await axios.post("http://localhost:5000/api/predict", {
        type: formData.type,
        amount: amount,
        oldBalance: oldBal, // Backend expects camelCase
        newBalance: newBal, // Backend expects camelCase
      });

      if (response.data.status === "success" || response.data.result) {
        // Handle varied response structures
        const data = response.data.data || { prediction: response.data.result, confidence: 95 }; 
        setResult(data);
        setDetectionMethod("AI Model Analysis");
      } else {
        setError(response.data.message || "Prediction failed");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to connect to backend. Make sure the server is running on http://localhost:5000"
      );
    } finally {
      // Only stop loading if we didn't do the Math check (which handles its own loading state)
      if (Math.abs((parseFloat(formData.old_balance) - parseFloat(formData.amount)) - parseFloat(formData.new_balance)) <= 1.0) {
          setLoading(false);
      }
    }
  };

  const handleReset = () => {
    setFormData({
      type: "online",
      amount: "",
      old_balance: "",
      new_balance: "",
    });
    setResult(null);
    setError(null);
    setDetectionMethod("");
  };

  return (
    <div className="max-w-6xl px-4 py-16 mx-auto sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Form Section */}
        <div className="p-8 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            Fraud Detection Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Transaction Type */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Transaction Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                <option value="online">Online</option>
                <option value="atm">ATM</option>
                <option value="card">Card</option>
                <option value="transfer">Transfer</option>
                <option value="cash_out">Cash Out</option>
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Transaction Amount (₹)
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="e.g., 500"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>

            {/* Old Balance */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Old Balance (₹)
              </label>
              <input
                type="number"
                name="old_balance"
                value={formData.old_balance}
                onChange={handleChange}
                placeholder="e.g., 5000"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>

            {/* New Balance */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                New Balance (₹)
              </label>
              <input
                type="number"
                name="new_balance"
                value={formData.new_balance}
                onChange={handleChange}
                placeholder="e.g., 4500"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="px-4 py-3 text-red-600 border border-red-500 rounded-lg bg-red-50">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-bold text-white transition ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading ? "Analyzing..." : "Detect Fraud"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 px-6 py-3 font-bold text-gray-700 transition bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Result Section */}
        <div>
          {result && (
            <div
              className={`p-8 rounded-lg shadow-md ${
                result.prediction === "Fraud"
                  ? "bg-red-50 border-2 border-red-500"
                  : "bg-green-50 border-2 border-green-500"
              }`}
            >
              <h3 className="mb-4 text-2xl font-bold">Prediction Result</h3>

              {/* Prediction Status */}
              <div className="mb-6">
                <p className="mb-2 text-gray-600">Status:</p>
                <div
                  className={`inline-block px-6 py-3 rounded-lg font-bold text-lg ${
                    result.prediction === "Fraud"
                      ? "bg-red-600 text-white"
                      : "bg-green-600 text-white"
                  }`}
                >
                  {result.prediction === "Fraud"
                    ? "🚨 FRAUD DETECTED"
                    : "✅ LEGITIMATE"}
                </div>
                {/* Method Display */}
                {detectionMethod && (
                    <p className="mt-2 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                        Detected by: {detectionMethod}
                    </p>
                )}
              </div>

              {/* Confidence Score */}
              <div className="mb-6">
                <p className="mb-2 text-gray-600">Confidence Score:</p>
                <div className="p-4 bg-white rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="font-bold">
                      {result.confidence ? result.confidence.toFixed(2) : "100.00"}%
                    </span>
                  </div>
                  <div className="w-full h-3 overflow-hidden bg-gray-300 rounded-full">
                    <div
                      style={{ width: `${result.confidence || 100}%` }}
                      className={`h-full transition-all ${
                        result.prediction === "Fraud"
                          ? "bg-red-600"
                          : "bg-green-600"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Transaction Summary */}
              <div className="p-4 mt-6 bg-white rounded-lg">
                <h4 className="mb-3 font-bold text-gray-900">
                  Transaction Summary
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <span className="font-semibold">Type:</span>{" "}
                    {formData.type.toUpperCase()}
                  </li>
                  <li>
                    <span className="font-semibold">Amount:</span> ₹
                    {parseFloat(formData.amount).toFixed(2)}
                  </li>
                  <li>
                    <span className="font-semibold">Old Balance:</span> ₹
                    {parseFloat(formData.old_balance).toFixed(2)}
                  </li>
                  <li>
                    <span className="font-semibold">New Balance:</span> ₹
                    {parseFloat(formData.new_balance).toFixed(2)}
                  </li>
                </ul>
              </div>

              {/* Recommendation */}
              <div className="p-4 mt-6 bg-white rounded-lg">
                <p className="text-gray-700">
                  <span className="font-bold">Recommendation: </span>
                  {result.prediction === "Fraud"
                    ? "Please review this transaction carefully. Contact your bank if you did not authorize it."
                    : "This transaction appears legitimate. You can proceed safely."}
                </p>
              </div>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <div className="mb-4 text-6xl">📊</div>
              <h3 className="mb-2 text-2xl font-bold text-gray-900">
                Ready to Scan
              </h3>
              <p className="text-gray-600">
                Fill in the form and click "Detect Fraud" to get instant
                predictions
              </p>
            </div>
          )}

          {loading && (
            <div className="p-8 text-center bg-white rounded-lg shadow-md">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 border-b-2 border-blue-600 rounded-full animate-spin"></div>
              </div>
              <h3 className="mb-2 text-2xl font-bold text-gray-900">
                Analyzing Transaction
              </h3>
              <p className="text-gray-600">
                Processing your request...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FraudDetector;