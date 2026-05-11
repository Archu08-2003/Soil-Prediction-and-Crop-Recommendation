# ArchanaAgro - Soil prediction and crop recommendation

ArchanaAgro empowers farmers by analyzing soil conditions and real-time weather data to recommend the most optimal crop for maximum yield.  
Our user dashboard captures location constraints and soil imagery to provide precise, data-driven agricultural insights at your fingertips.

## 🌟 Features

- **User Authentication:** Secure signup and login functionality using JWT.
- **Interactive Dashboard:** Upload soil images and capture location parameters.
- **Geolocation Integration:** Automatically pull latitude and longitude from the browser.
- **Mock ML Engine:** Simulates a machine learning analysis of soil image and location to extrapolate pH, Nitrogen, Phosphorus, Potassium, Moisture, and Weather details.
- **Beautiful Results View:** Premium UI displaying the analysis results and crop recommendations.
- **History Tracking:** Save and view past recommendations in your user profile.

## 🛠️ Technology Stack

- **Frontend:** React.js (Vite), React Router, Context API, Axios, Framer Motion, Vanilla CSS
- **Backend:** Node.js, Express.js, Multer (file uploads)
- **Database:** MongoDB, Mongoose
- **Security:** bcryptjs, JSON Web Tokens (JWT)

---

## 🚀 How to Run the Project

This project requires both the **Backend Server** and the **Frontend Client** to be running simultaneously.

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or a MongoDB Atlas URI in your `.env` file).

### Step 1: Start the Backend Server

1. Open a terminal.
2. Navigate to the `server` directory:
   ```bash
   cd server
   ```
3. Start the Node.js Express server:
   ```bash
   node index.js
   ```
   *You should see a message saying "MongoDB Connected..." and "Server started on port 5000".*

### Step 2: Start the Frontend Client

1. Open a **new** terminal window.
2. Navigate to the `client` directory:
   ```bash
   cd client
   ```
3. Start the React development server:
   ```bash
   npm run dev
   ```
   *You should see an output indicating the local URL, usually `http://localhost:5173`.*

### Step 3: Access the Application

1. Open your web browser.
2. Navigate to `http://localhost:5173`.
3. Sign up for a new account.
4. Go to the dashboard, upload a soil image, click **"Use Current Location"**, and start the analysis!

---

## 📁 Project Structure

```text
Soil-Crop Recommendations/
├── client/                 # React Frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable UI parts (Navbar, etc.)
│       ├── context/        # AuthContext for state management
│       ├── pages/          # Login, Signup, Dashboard, Results, History
│       ├── App.jsx         # Main router
│       └── index.css       # Global styling and premium UI tokens
├── server/                 # Node.js Backend
│   ├── controllers/
│   ├── middleware/         # Auth verification and Multer upload handling
│   ├── models/             # Mongoose Schemas (User, RecommendationHistory)
│   ├── routes/             # Express API endpoints
│   ├── uploads/            # Directory where user images are stored
│   └── index.js            # Main entry point for the backend
└── README.md
```

## 🤖 Replacing the Mock ML with a Real Python Model

Currently, the analysis is powered by a mock function in `server/routes/recommendation.js` (`getMockPrediction`). 

When your real Python ML model is ready:
1. Build a small Python API (using Flask or FastAPI) that accepts the image and coordinates.
2. In `server/routes/recommendation.js`, update the `/analyze` route to make an `axios.post` request to your Python API instead of calling the mock function.
3. Return the real results to the frontend!
