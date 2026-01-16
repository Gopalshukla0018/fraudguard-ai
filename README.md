# FraudGuard AI

A full-stack fraud detection system that leverages machine learning to identify suspicious transactions in real-time. The platform combines a modern React frontend with a Node.js/Express backend and Python ML engine for fast, accurate fraud detection.

## Features

- **Real-time Fraud Detection** - Instant analysis of transaction patterns using RandomForest ML model
- **Multi-transaction Support** - Detect fraud across online, ATM, and card transactions
- **Professional Architecture** - Clean MVC structure with separation of concerns
- **REST API** - Well-documented API endpoints for easy integration
- **Fast Predictions** - Sub-500ms response times for immediate feedback
- **Input Validation** - Client-side and server-side validation for data integrity
- **Error Handling** - Comprehensive error management and user-friendly messages

## Tech Stack

| Component          | Technology                 |
| ------------------ | -------------------------- |
| Frontend           | React 18 + React Router v6 |
| Styling            | Tailwind CSS + PostCSS     |
| Build Tool         | Vite                       |
| Backend            | Express.js (Node.js)       |
| ML Engine          | Python + scikit-learn      |
| HTTP Client        | Axios                      |
| Process Management | Node.js child_process      |

## Project Structure

```
FraudGuardAI/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   └── FraudDetector.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Express.js API
│   ├── controllers/         # Business logic
│   │   └── fraudController.js
│   ├── routes/              # API routes
│   │   └── fraudRoutes.js
│   ├── middleware/          # Custom middleware
│   │   └── errorHandler.js
│   ├── utils/               # Utility functions
│   │   └── pythonModel.js
│   ├── server.js
│   └── package.json
│
├── ai_engine/               # Python ML module
│   ├── model.py            # Fraud detection model
│   └── __init__.py
│
└── README.md
```

## Installation

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

### Python Dependencies

Ensure Python packages are installed:

```bash
pip install scikit-learn pandas numpy
```

## Usage

### Development Mode

**Terminal 1 - Start Backend:**

```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Start Frontend:**

```bash
cd frontend
npm run dev
# App runs on http://localhost:5173 (or assigned port)
```

### API Endpoints

#### Health Check

```bash
GET http://localhost:5000/api/health

Response:
{
  "status": "OK",
  "message": "FraudGuard AI Backend is running",
  "timestamp": "2024-01-16T10:30:45.123Z"
}
```

#### Fraud Detection

```bash
POST http://localhost:5000/api/predict

Request Body:
{
  "type": "online",           # "online", "atm", or "card"
  "amount": 500.00,           # Transaction amount
  "old_balance": 2000.00,     # Balance before transaction
  "new_balance": 1500.00      # Balance after transaction
}

Response:
{
  "status": "success",
  "data": {
    "prediction": "Legitimate",
    "confidence": 0.95,
    "risk_score": 0.05
  }
}
```

## How It Works

1. **User Input** - Customer submits transaction details via the web form
2. **Validation** - Frontend validates input, backend performs additional checks
3. **ML Processing** - Python RandomForest model analyzes transaction patterns
4. **Prediction** - Model returns fraud/legitimate classification with confidence score
5. **Display Result** - Frontend shows instant feedback to the user

## Architecture

### Backend Flow

```
HTTP Request → Express Router → Controller → Python Model → JSON Response
```

### Model Details

The fraud detection model uses RandomForest with the following configuration:

- **Estimators**: 100 decision trees
- **Max Depth**: 5 (prevents overfitting)
- **Features**:
  - Transaction Type (categorical)
  - Transaction Amount (numerical)
  - Old Account Balance (numerical)
  - New Account Balance (numerical)

## Key Features Explained

### Model Training

The AI model trains dynamically on transaction patterns. It evaluates factors such as:

- Unusual transaction amounts relative to account balance
- Suspicious transaction type patterns
- Balance anomalies (overdrafts, large transfers)

### Error Handling

Comprehensive error handling ensures:

- Invalid input detection
- Python process failure recovery (automatic python3 fallback)
- Graceful API error responses
- User-friendly error messages

### Security

- CORS enabled for frontend-backend communication
- Input validation and type checking
- Error details hidden in production mode

## Development

### Project is structured following MVC principles:

- **Models** - Python scikit-learn ML model
- **Views** - React components (frontend UI)
- **Controllers** - Node.js request handlers in `controllers/` folder
- **Routes** - API endpoint definitions in `routes/` folder
- **Utilities** - Helper functions in `utils/` folder

## Performance

- API Response Time: ~200-500ms
- Frontend Load Time: <2s
- Model Prediction: <100ms
- Memory Usage: ~150MB (optimized)

## Contributing

Contributions are welcome! Feel free to:

- Report bugs and request features
- Submit pull requests with improvements
- Improve documentation

## License

MIT License - Feel free to use this project for personal or commercial purposes.
