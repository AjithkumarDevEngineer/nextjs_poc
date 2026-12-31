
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

# 5. Port change
uvicorn app.main:app --reload --port 5050

# Production 
uvicorn app.main:app --host 0.0.0.0 --port $PORT

# Backend 
Render
https://dashboard.render.com/

# Postgres
Neon
https://console.neon.tech/app/org-blue-tooth-75709345/projects


<!-- MODEL -->

{
  "title": "Business Reports",
  "description": "Financial, Sales and Operational Reports",
  "is_active": true,
  "years": [
    {
      "year": 2025,
      "categories": [
        {
          "category_id": "financial",
          "title": "Financial",
          "metrics": [
            {
              "metric_id": "revenue",
              "title": "Revenue",
              "quarters": {
                "q1": 150000,
                "q2": 180000,
                "q3": 210000,
                "q4": 220000
              }
            },
            {
              "metric_id": "expenses",
              "title": "Expenses",
              "quarters": {
                "q1": 80000,
                "q2": 90000,
                "q3": 100000,
                "q4": 110000
              }
            },
            {
              "metric_id": "net-profit",
              "title": "Net Profit",
              "quarters": {
                "q1": 70000,
                "q2": 90000,
                "q3": 110000,
                "q4": 110000
              }
            }
          ]
        },
        {
          "category_id": "sales",
          "title": "Sales",
          "metrics": [
            {
              "metric_id": "total-sales",
              "title": "Total Sales",
              "quarters": {
                "q1": 200000,
                "q2": 210000,
                "q3": 220000,
                "q4": 230000
              }
            },
            {
              "metric_id": "orders",
              "title": "Total Orders",
              "quarters": {
                "q1": 1200,
                "q2": 1300,
                "q3": 1400,
                "q4": 1500
              }
            },
            {
              "metric_id": "customers",
              "title": "Customers",
              "quarters": {
                "q1": 800,
                "q2": 850,
                "q3": 900,
                "q4": 950
              }
            }
          ]
        },
        {
          "category_id": "operational",
          "title": "Operational",
          "metrics": [
            {
              "metric_id": "employees",
              "title": "Employees",
              "quarters": {
                "q1": 50,
                "q2": 52,
                "q3": 54,
                "q4": 56
              }
            },
            {
              "metric_id": "productivity",
              "title": "Productivity",
              "quarters": {
                "q1": 85,
                "q2": 86,
                "q3": 87,
                "q4": 88
              }
            },
            {
              "metric_id": "projects",
              "title": "Completed Projects",
              "quarters": {
                "q1": 20,
                "q2": 22,
                "q3": 24,
                "q4": 26
              }
            }
          ]
        }
      ]
    },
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
                "q1": 150000,
                "q2": 180000,
                "q3": 210000,
                "q4": 220000
              }
            },
            {
              "metric_id": "expenses",
              "title": "Expenses",
              "quarters": {
                "q1": 80000,
                "q2": 90000,
                "q3": 100000,
                "q4": 110000
              }
            },
            {
              "metric_id": "net-profit",
              "title": "Net Profit",
              "quarters": {
                "q1": 70000,
                "q2": 90000,
                "q3": 110000,
                "q4": 110000
              }
            }
          ]
        },
        {
          "category_id": "sales",
          "title": "Sales",
          "metrics": [
            {
              "metric_id": "total-sales",
              "title": "Total Sales",
              "quarters": {
                "q1": 200000,
                "q2": 210000,
                "q3": 220000,
                "q4": 230000
              }
            },
            {
              "metric_id": "orders",
              "title": "Total Orders",
              "quarters": {
                "q1": 1200,
                "q2": 1300,
                "q3": 1400,
                "q4": 1500
              }
            },
            {
              "metric_id": "customers",
              "title": "Customers",
              "quarters": {
                "q1": 800,
                "q2": 850,
                "q3": 900,
                "q4": 950
              }
            }
          ]
        },
        {
          "category_id": "operational",
          "title": "Operational",
          "metrics": [
            {
              "metric_id": "employees",
              "title": "Employees",
              "quarters": {
                "q1": 50,
                "q2": 52,
                "q3": 54,
                "q4": 56
              }
            },
            {
              "metric_id": "productivity",
              "title": "Productivity",
              "quarters": {
                "q1": 85,
                "q2": 86,
                "q3": 87,
                "q4": 88
              }
            },
            {
              "metric_id": "projects",
              "title": "Completed Projects",
              "quarters": {
                "q1": 20,
                "q2": 22,
                "q3": 24,
                "q4": 26
              }
            }
          ]
        }
      ]
    },
    {
      "year": 2027,
      "categories": [
        {
          "category_id": "financial",
          "title": "Financial",
          "metrics": [
            {
              "metric_id": "revenue",
              "title": "Revenue",
              "quarters": {
                "q1": 150000,
                "q2": 180000,
                "q3": 210000,
                "q4": 220000
              }
            },
            {
              "metric_id": "expenses",
              "title": "Expenses",
              "quarters": {
                "q1": 80000,
                "q2": 90000,
                "q3": 100000,
                "q4": 110000
              }
            },
            {
              "metric_id": "net-profit",
              "title": "Net Profit",
              "quarters": {
                "q1": 70000,
                "q2": 90000,
                "q3": 110000,
                "q4": 110000
              }
            }
          ]
        },
        {
          "category_id": "sales",
          "title": "Sales",
          "metrics": [
            {
              "metric_id": "total-sales",
              "title": "Total Sales",
              "quarters": {
                "q1": 2000,
                "q2": 210000,
                "q3": 220000,
                "q4": 230000
              }
            },
            {
              "metric_id": "orders",
              "title": "Total Orders",
              "quarters": {
                "q1": 1200,
                "q2": 1300,
                "q3": 1400,
                "q4": 1500
              }
            },
            {
              "metric_id": "customers",
              "title": "Customers",
              "quarters": {
                "q1": 800,
                "q2": 850,
                "q3": 900,
                "q4": 950
              }
            }
          ]
        },
        {
          "category_id": "operational",
          "title": "Operational",
          "metrics": [
            {
              "metric_id": "employees",
              "title": "Employees",
              "quarters": {
                "q1": 50,
                "q2": 52,
                "q3": 54,
                "q4": 56
              }
            },
            {
              "metric_id": "productivity",
              "title": "Productivity",
              "quarters": {
                "q1": 85,
                "q2": 86,
                "q3": 87,
                "q4": 88
              }
            },
            {
              "metric_id": "projects",
              "title": "Completed Projects",
              "quarters": {
                "q1": 20,
                "q2": 22,
                "q3": 24,
                "q4": 26
              }
            }
          ]
        }
      ]
    }
  ]
}
