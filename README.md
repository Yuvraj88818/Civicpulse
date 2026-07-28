# CivicPulse - Municipal Complaint Management System

CivicPulse is a full-stack web application designed to bridge the gap between citizens and municipal authorities. It provides a platform for residents to report civic issues (like potholes, broken streetlights, or waste management problems) and allows city administrators to efficiently track, manage, and resolve them.

This project was built to demonstrate proficiency in modern web development, API security, and database management.

## 🚀 Features

### For Citizens
* **Secure Authentication**: Register and login securely using JWT.
* **Issue Reporting**: Submit complaints with categories, priorities, location tracking, and image uploads.
* **Status Tracking**: Monitor the live resolution status of reported issues through an interactive timeline.
* **Dashboard**: View a summary and history of all personal reports.

### For Administrators
* **Command Center**: Real-time analytics dashboard with dynamic charts (Recharts) visualizing complaints by category, status, and monthly trends.
* **Registry Management**: Advanced data tables with multi-filter capabilities (status, priority, category) and search.
* **Action Hub**: Update complaint statuses, assign priorities, and communicate official responses directly to citizens.
* **Data Export**: 1-click CSV generation for official records.

## 💻 Tech Stack

**Frontend:**
* React.js (v18)
* Vite
* Tailwind CSS (Custom Dark Mode UI / Glassmorphism)
* React Router DOM
* Recharts (Data Visualization)
* Lucide React (Icons)

**Backend:**
* Node.js
* Express.js
* MongoDB & Mongoose (Cloud Atlas)
* JWT (JSON Web Tokens)
* Bcrypt (Password Hashing)
* Multer (File Uploads)

**Security & Deployment:**
* Helmet, Express-Rate-Limit, HPP, Express-Mongo-Sanitize
* Configured for Vercel (Frontend) and Render (Backend)

## 🛠️ Local Development Setup

### Prerequisites
* Node.js (v18 or higher)
* A MongoDB Atlas Cluster (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/civicpulse.git
cd civicpulse
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```
Run the seed script to populate demo data, then start the server:
```bash
npm run seed
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
```
Start the Vite development server:
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

## 🔒 Security Implementations
This application includes industry-standard security measures:
* **Helmet** to set secure HTTP headers.
* **Rate Limiting** to prevent brute-force and DDoS attacks.
* **NoSQL Injection Prevention** via `express-mongo-sanitize`.
* **HTTP Parameter Pollution Protection** via `hpp`.
* **Strict CORS policies** tied to environment variables.

## 📄 License
This project is open-source and available under the MIT License.
