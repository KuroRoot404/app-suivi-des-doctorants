#!/bin/bash
echo "Testing API..."
curl -X POST http://localhost:5000/api/utilisateurs \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "TestName",
    "prenom": "TestFirst",
    "email": "test'$(date +%s)'@test.com",
    "motdepasse": "TestPass123",
    "role": "DOCTORANT"
  }' \
  -w "\nStatus: %{http_code}\n"
