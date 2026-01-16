#!/usr/bin/env python3
"""
FraudGuard AI - Machine Learning Model
Trains a RandomForest classifier for fraud detection
"""

import sys
import json
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

# Dummy dataset with 25+ rows of transaction data
dummy_data = {
    'transaction_type': ['online', 'atm', 'online', 'card', 'online', 'atm', 'card', 'online', 
                         'atm', 'card', 'online', 'atm', 'card', 'online', 'atm',
                         'online', 'card', 'atm', 'online', 'card', 'atm', 'online',
                         'card', 'atm', 'online', 'card', 'atm'],
    'amount': [150, 500, 5000, 200, 10000, 300, 450, 2000, 
               600, 1500, 750, 800, 3000, 9500, 250,
               350, 400, 550, 15000, 180, 650, 2500,
               700, 900, 120, 4500, 210],
    'old_balance': [5000, 10000, 2000, 8000, 3000, 15000, 7000, 5000,
                    12000, 6000, 9000, 4000, 11000, 2000, 16000,
                    14000, 8500, 5500, 1000, 20000, 3500, 6000,
                    9500, 7500, 11000, 4500, 13000],
    'new_balance': [4850, 9500, -3000, 7800, -7000, 14700, 6550, 3000,
                    11400, 4500, 8250, 3200, 8000, -7500, 15750,
                    13650, 8100, 4950, -14000, 19820, 2850, 3500,
                    8800, 6600, 10880, 0, 12790],
    'fraud': [0, 0, 1, 0, 1, 0, 0, 0,
              0, 0, 0, 0, 1, 1, 0,
              0, 0, 0, 1, 0, 0, 1,
              0, 0, 0, 1, 0]
}

def train_model():
    """Train RandomForest model on dummy data"""
    df = pd.DataFrame(dummy_data)
    
    # Encode categorical variable (transaction_type)
    le = LabelEncoder()
    df['transaction_type_encoded'] = le.fit_transform(df['transaction_type'])
    
    # Features and target
    X = df[['transaction_type_encoded', 'amount', 'old_balance', 'new_balance']]
    y = df['fraud']
    
    # Train RandomForest
    model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=5)
    model.fit(X, y)
    
    return model, le

def predict_fraud(input_data):
    """
    Predict if transaction is fraud or safe
    Args:
        input_data: dict with keys - type, amount, old_balance, new_balance
    """
    try:
      
        model, label_encoder = train_model()
        
            # Encode transaction type
        transaction_type_encoded = label_encoder.transform([input_data['type']])[0]
        
        # Prepare input for prediction
        input_features = [[
            transaction_type_encoded,
            float(input_data['amount']),
            float(input_data['old_balance']),
            float(input_data['new_balance'])
        ]]
        
        # Make prediction
        prediction = model.predict(input_features)[0]
        prediction_proba = model.predict_proba(input_features)[0]
        
        # Return result
        result = {
            'status': 'success',
            'prediction': 'Fraud' if prediction == 1 else 'Legitimate',
            'confidence': float(max(prediction_proba)) * 100
        }
        
        return result
    except Exception as e:
        return {
            'status': 'error',
            'message': str(e)
        }

if __name__ == '__main__':
    try:
        # Read JSON input from command line argument
        input_json = sys.argv[1]
        input_data = json.loads(input_json)
        
        # Make prediction
        result = predict_fraud(input_data)
        
        # Print ONLY the JSON result to stdout
        print(json.dumps(result))
        
    except (IndexError, json.JSONDecodeError) as e:
        error_result = {
            'status': 'error',
            'message': f'Invalid input: {str(e)}'
        }
        print(json.dumps(error_result))
        sys.exit(1)
