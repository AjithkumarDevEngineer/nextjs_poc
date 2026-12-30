
## Getting Started
npm run dev

<!-- Python -->

# 1. Initiate 
python -m venv .venv

# 2. Activate
.\.venv\Scripts\Activate.ps1

# 3. Install dependencies
python -m pip install -r requirements.txt

# 4. Run backend
python -m uvicorn app.main:app --reload


<!-- MODEL -->
{
  "title": "AK Business Reports",
  "description": "Financial and operational reports",
  "is_active": true,
  "years": [
    {
      "year": 2026,
      "categories": [
        {
          "category_id": "financial",
          "title": "Financial",
          "metrics": [
            {
              "metric_id": "revenue",
              "title": "Revenue",
              "quarters": {
                "q1": 1500,
                "q2": 890,
                "q3": 7890,
                "q4": 60
              }
            }
          ]
        }
      ]
    }
  ]
}