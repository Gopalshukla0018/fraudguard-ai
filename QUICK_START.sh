#!/bin/bash
# FraudGuard AI - Quick Start Script

echo "╔════════════════════════════════════════════════════════╗"
echo "║        🛡️  FraudGuard AI - Fraud Detection System       ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Step 1: Python Setup
echo "STEP 1: Checking Python Installation..."
python --version
pip show pandas scikit-learn

echo ""
echo "If libraries not found, install them:"
echo "  pip install pandas scikit-learn"
echo ""

# Step 2: Backend
echo "STEP 2: Starting Backend Server..."
echo "Navigate to backend folder and run:"
echo "  cd backend"
echo "  npm install"
echo "  npm start"
echo ""

# Step 3: Frontend
echo "STEP 3: Starting Frontend Server (in NEW terminal)..."
echo "Navigate to frontend folder and run:"
echo "  cd frontend"
echo "  npm install"
echo "  npm run dev"
echo ""

# Access
echo "╔════════════════════════════════════════════════════════╗"
echo "║                   🎉 Ready to Use!                     ║"
echo "╠════════════════════════════════════════════════════════╣"
echo "║  Frontend: http://localhost:5173                       ║"
echo "║  Backend:  http://localhost:5000/api/health           ║"
echo "║  API:      POST http://localhost:5000/api/predict     ║"
echo "╚════════════════════════════════════════════════════════╝"
