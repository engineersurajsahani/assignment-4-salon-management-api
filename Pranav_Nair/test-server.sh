#!/bin/bash
cd "$(dirname "$0")"
export PORT=4000

# Start server in background
node server.js &
SERVER_PID=$!

# Wait for server to be ready
for i in $(seq 1 10); do
  if curl -s http://127.0.0.1:4000/ > /dev/null 2>&1; then
    break
  fi
  sleep 1
done

echo "=== 1. GET / (Welcome) ==="
curl -s http://127.0.0.1:4000/
echo ""

echo "=== 2. POST /register ==="
curl -s -X POST http://127.0.0.1:4000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"salonuser","email":"salon@test.com","password":"pass123"}'
echo ""

echo "=== 3. POST /login ==="
LOGIN_RESP=$(curl -s -X POST http://127.0.0.1:4000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"salon@test.com","password":"pass123"}')
echo "$LOGIN_RESP"
TOKEN=$(echo "$LOGIN_RESP" | python3 -c "import sys,json; print(json.load(sys.stdin).get('token',''))" 2>/dev/null)

echo ""
echo "=== 4. GET /salons ==="
curl -s http://127.0.0.1:4000/salons
echo ""

echo "=== 5. POST /salons (with JWT) ==="
curl -s -X POST http://127.0.0.1:4000/salons \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Glam Studio","city":"New York","address":"123 Main St","rating":4.5}'
echo ""

echo "=== 6. GET /salons/top ==="
curl -s http://127.0.0.1:4000/salons/top
echo ""

echo "=== 7. GET /salons/city/New York ==="
curl -s "http://127.0.0.1:4000/salons/city/New%20York"
echo ""

echo "=== 8. GET /salons/:id/services ==="
SALON_ID=$(curl -s http://127.0.0.1:4000/salons | python3 -c "import sys,json; d=json.load(sys.stdin); print(d['salons'][0]['id'] if d.get('salons') else '')" 2>/dev/null)
echo "Salon ID: $SALON_ID"
curl -s "http://127.0.0.1:4000/salons/$SALON_ID/services"
echo ""

echo "=== 9. POST /salons/:id/services (with JWT) ==="
curl -s -X POST "http://127.0.0.1:4000/salons/$SALON_ID/services" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"serviceName":"Haircut","price":30,"duration":"40 min","isAvailable":true}'
echo ""

echo "=== 10. GET /services/available ==="
curl -s http://127.0.0.1:4000/services/available
echo ""

echo "=== 11. POST /salons (without JWT — should 401) ==="
curl -s -X POST http://127.0.0.1:4000/salons \
  -H "Content-Type: application/json" \
  -d '{"name":"NoAuth","city":"X","address":"Y"}'
echo ""

echo "=== 12. GET /nonexistent (404) ==="
curl -s http://127.0.0.1:4000/nonexistent
echo ""

# Cleanup: kill server
kill $SERVER_PID 2>/dev/null
echo ""
echo "=== ALL TESTS COMPLETE ==="
