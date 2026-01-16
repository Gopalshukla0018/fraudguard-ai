#!/usr/bin/env python3
"""
FraudGuard AI - API Test Script
Test the backend API without using the frontend
"""

import requests
import json
import time

# Configuration
BACKEND_URL = "http://localhost:5000"
API_ENDPOINT = f"{BACKEND_URL}/api/predict"
HEALTH_ENDPOINT = f"{BACKEND_URL}/api/health"

def print_header(text):
    print("\n" + "="*60)
    print(f"  {text}")
    print("="*60 + "\n")

def test_health():
    """Test if backend is running"""
    print_header("Testing Backend Health")
    try:
        response = requests.get(HEALTH_ENDPOINT, timeout=5)
        print(f"Status: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.status_code == 200
    except Exception as e:
        print(f"ERROR: Cannot connect to backend!")
        print(f"Make sure backend is running: npm start")
        print(f"Error: {str(e)}")
        return False

def test_prediction(transaction_type, amount, old_balance, new_balance):
    """Test fraud prediction"""
    data = {
        "type": transaction_type,
        "amount": amount,
        "old_balance": old_balance,
        "new_balance": new_balance
    }
    
    print(f"\nInput: {json.dumps(data, indent=2)}")
    
    try:
        response = requests.post(API_ENDPOINT, json=data, timeout=10)
        print(f"Status: {response.status_code}")
        result = response.json()
        print(f"Result: {json.dumps(result, indent=2)}")
        
        if response.status_code == 200 and result.get('status') == 'success':
            prediction = result['data']['prediction']
            confidence = result['data']['confidence']
            print(f"\n✓ Prediction: {prediction} (Confidence: {confidence:.2f}%)")
            return True
        else:
            print(f"\n✗ Prediction failed")
            return False
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return False

def main():
    print("\n")
    print("╔════════════════════════════════════════════════════════════╗")
    print("║     🛡️  FraudGuard AI - Backend API Test Script           ║")
    print("╚════════════════════════════════════════════════════════════╝")
    
    # Test 1: Health check
    print_header("Test 1: Backend Health Check")
    if not test_health():
        print("\n❌ Backend is not running!")
        print("Start it with: cd backend && npm start")
        return
    
    print("\n✅ Backend is running!")
    
    # Test 2-5: Different scenarios
    test_cases = [
        {
            "name": "Test 2: Legitimate Transaction",
            "type": "online",
            "amount": 100,
            "old_balance": 5000,
            "new_balance": 4900
        },
        {
            "name": "Test 3: Suspicious Transaction (Large Amount)",
            "type": "online",
            "amount": 5000,
            "old_balance": 1000,
            "new_balance": -4000
        },
        {
            "name": "Test 4: ATM Withdrawal",
            "type": "atm",
            "amount": 500,
            "old_balance": 10000,
            "new_balance": 9500
        },
        {
            "name": "Test 5: Card Purchase",
            "type": "card",
            "amount": 250,
            "old_balance": 3000,
            "new_balance": 2750
        }
    ]
    
    passed = 0
    failed = 0
    
    for test in test_cases:
        print_header(test["name"])
        if test_prediction(test["type"], test["amount"], test["old_balance"], test["new_balance"]):
            passed += 1
        else:
            failed += 1
        time.sleep(1)
    
    # Summary
    print_header("Test Summary")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    print(f"Total: {passed + failed}")
    
    if failed == 0:
        print("\n✅ All tests passed! Backend is working correctly!")
    else:
        print(f"\n❌ {failed} test(s) failed. Check the errors above.")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nTest interrupted by user.")
    except Exception as e:
        print(f"\n❌ Unexpected error: {str(e)}")
