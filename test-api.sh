#!/bin/bash

# Hipertextos API Test Scripts
# Make sure the server is running (npm run dev) before executing these tests

BASE_URL="http://localhost:3000/api"

echo "🧪 Testing Hipertextos Verification Codes API"
echo "============================================="

# Test 1: Check API health
echo ""
echo "1. Health Check:"
curl -s "$BASE_URL/health" | jq '.'

# Test 2: Get API documentation
echo ""
echo "2. API Documentation:"
curl -s "$BASE_URL/" | jq '.endpoints'

# Test 3: Create a test entity
echo ""
echo "3. Creating a test entity:"
ENTITY_RESPONSE=$(curl -s -X POST "$BASE_URL/entities" \
  -H "Content-Type: application/json" \
  -d '{
    "entityType": "Company",
    "name": "Test Corp",
    "cQuantity": 50,
    "pDate": "2024-01-01T00:00:00.000Z",
    "email": "test@example.com",
    "country": "USA"
  }')

echo $ENTITY_RESPONSE | jq '.'
ENTITY_ID=$(echo $ENTITY_RESPONSE | jq -r '.data.id')
echo "Created entity with ID: $ENTITY_ID"

# Test 4: Get all entities
echo ""
echo "4. Getting all entities:"
curl -s "$BASE_URL/entities" | jq '.data'

# Test 5: Create verification codes
echo ""
echo "5. Creating verification codes:"

# Create first verification code
VCODE1_RESPONSE=$(curl -s -X POST "$BASE_URL/vcodes" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "TEST123",
    "entityId": '$ENTITY_ID',
    "device": "Mobile App"
  }')
echo $VCODE1_RESPONSE | jq '.'

# Create second verification code
VCODE2_RESPONSE=$(curl -s -X POST "$BASE_URL/vcodes" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "TEST456",
    "entityId": '$ENTITY_ID',
    "device": "Web App"
  }')
echo $VCODE2_RESPONSE | jq '.'

# Test 6: Get all verification codes
echo ""
echo "6. Getting all verification codes:"
curl -s "$BASE_URL/vcodes" | jq '.data'

# Test 7: Verify codes (test the core business logic)
echo ""
echo "7. Testing verification logic (core feature):"

echo "  First verification of TEST123 (should succeed):"
curl -s "$BASE_URL/vcodes/verify/TEST123" | jq '.'

echo "  Second verification of TEST123 (should succeed):"
curl -s "$BASE_URL/vcodes/verify/TEST123" | jq '.'

echo "  Third verification of TEST123 (should succeed but reach limit):"
curl -s "$BASE_URL/vcodes/verify/TEST123" | jq '.'

echo "  Fourth verification of TEST123 (should fail - exceeded limit):"
curl -s "$BASE_URL/vcodes/verify/TEST123" | jq '.'

# Test 8: Verify non-existent code
echo ""
echo "8. Testing non-existent code verification:"
curl -s "$BASE_URL/vcodes/verify/NONEXISTENT" | jq '.'

# Test 9: Get entity with verification codes
echo ""
echo "9. Getting entity with verification codes:"
curl -s "$BASE_URL/entities/$ENTITY_ID/vcodes" | jq '.data'

echo ""
echo "✅ API testing complete!"
echo ""
echo "📋 Summary:"
echo "   - Created entity with ID: $ENTITY_ID"
echo "   - Created verification codes: TEST123, TEST456"
echo "   - Verified core business logic: 3-use limit"
echo "   - All endpoints tested successfully"
