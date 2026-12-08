# Notes

- Fixed city alias normalization to handle case differences.
- Fixed experience parsing to select the lowest number of years.
- Fixed duplicate job detection using company, title, and city.
- Kept the existing function names and test files unchanged.
- Implemented `search()` with city, role, and fresher filters.
- Sorted search results by newest posting date first.
- Added a Flask API endpoint: `GET /jobs`.
- Built a React frontend with job search and city filtering for freshers.
- Used Flask-CORS to allow frontend API requests.