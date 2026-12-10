# VidyaOne frontend API contract

The React frontend uses one API base URL:

REACT_APP_API_URL=http://localhost:5000/api

Expected public endpoints:
- GET /site/home
- GET /site/about
- GET /site/settings
- GET /courses?page=1&limit=50&search=
- GET /courses/:slug
- GET /faculty
- GET /results
- POST /contact

Expected authenticated endpoints:
- POST /signup
- POST /login
- GET /profile
- PUT /profile
- POST /enrollment/create-order
- GET /enrollment/my-enrollments
- GET /enrollment/:enrollmentId
- GET /enrollment/:enrollmentId/content
- POST /payment/verify
- POST /payment/failure
- POST /ai/ask

Response fields used by the frontend:
- Course list: { success, courses, pagination }
- Course details: { success, course }
- Site page: { success, page, featuredCourses? }
- Faculty: { success, faculty }
- Results: { success, results }
- Contact submission: { success, message, enquiryId }
- Profile: { success, user }
- Enrollments: { success, enrollments }
- Enrollment details: { success, enrollment }
- Create payment order: { success, order, enrollmentId, razorpayKey, course }
- AI response: { success, answer }

Existing login, signup, dashboard and course-learning pages already call their corresponding API endpoints. The backend must keep these endpoint and response contracts aligned.
