# Driver Delivery Management System

## Overview

The Driver Delivery Management System is a full-stack web application built using **Node.js**, **Express.js**, **React.js**, and **MongoDB**. The application allows administrators to manage drivers and delivery jobs, assign drivers to deliveries, and enables drivers to manage their assigned deliveries and upload proof of delivery.

---

# Features

## Authentication

* JWT Authentication
* Admin Login
* Driver Login
* Role-based Authorization

## Driver Management

* Add Driver
* Update Driver
* Delete Driver
* View Driver List

## Delivery Job Management

* Create Delivery Job
* Update Delivery Job
* View Delivery Job Details
* List Delivery Jobs

## Driver Assignment

* Assign Delivery Jobs to Drivers

## Driver Operations

* View Assigned Jobs
* Start Delivery
* Complete Delivery
* Update Delivery Status

## Proof of Delivery (POD)

* Customer Signature
* Delivery Photo URL
* Delivery Remarks

---

# Technology Stack

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* CORS

## Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap

---

# Project Structure

```text
driver-delivery-management
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── app.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

# Database Design

## User Collection

| Field    | Type            |
| -------- | --------------- |
| name     | String          |
| email    | String          |
| password | String (Hashed) |
| role     | Admin / Driver  |

---

## Driver Collection

| Field                | Type              |
| -------------------- | ----------------- |
| userId               | ObjectId (User)   |
| contactNumber        | String            |
| vehicleNumber        | String            |
| drivingLicenseNumber | String            |
| status               | Active / Inactive |

---

## DeliveryJob Collection

| Field                 | Type                                   |
| --------------------- | -------------------------------------- |
| customerName          | String                                 |
| customerAddress       | String                                 |
| customerContactNumber | String                                 |
| deliveryDate          | Date                                   |
| deliveryStatus        | Pending / Started / Delivered / Failed |
| assignedDriver        | ObjectId (Driver)                      |

---

## ProofOfDelivery Collection

| Field             | Type                   |
| ----------------- | ---------------------- |
| jobId             | ObjectId (DeliveryJob) |
| customerSignature | String                 |
| deliveryPhotoUrl  | String                 |
| remarks           | String                 |

---

# API Endpoints

## Authentication

| Method | Endpoint        |
| ------ | --------------- |
| POST   | /api/auth/login |

---

## Driver Management

| Method | Endpoint         |
| ------ | ---------------- |
| POST   | /api/drivers     |
| GET    | /api/drivers     |
| GET    | /api/drivers/:id |
| PUT    | /api/drivers/:id |
| DELETE | /api/drivers/:id |

---

## Delivery Job Management

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /api/jobs     |
| GET    | /api/jobs     |
| GET    | /api/jobs/:id |
| PUT    | /api/jobs/:id |

---

## Driver Assignment

| Method | Endpoint                    |
| ------ | --------------------------- |
| POST   | /api/assignments/assign     |
| GET    | /api/assignments/my-jobs    |
| PUT    | /api/assignments/status/:id |

---

## Proof of Delivery

| Method | Endpoint        |
| ------ | --------------- |
| POST   | /api/pod        |
| GET    | /api/pod/:jobId |

---

# Installation Guide

## 1. Clone the Repository

```bash
git clone <repository-url>
```

---

## 2. Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/driver-delivery
JWT_SECRET=driver_delivery_secret
```

Run the backend server.

```bash
npm run dev
```

Backend will start on:

```
http://localhost:5000
```

---

## 3. Create Default Admin

Run the seed file once.

```bash
node seed.js
```

Default Admin Credentials:

Email

```
admin@test.com
```

Password

```
admin123
```

---

## 4. Frontend Setup

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the React application.

```bash
npm run dev
```

Frontend will start on:

```
http://localhost:5173
```

---

# Testing

### Backend

Test APIs using Postman.

Flow:

1. Login as Admin
2. Add Driver
3. Create Delivery Job
4. Assign Driver
5. Login as Driver
6. View Assigned Jobs
7. Start Delivery
8. Complete Delivery
9. Upload Proof of Delivery

---

### Frontend

1. Login as Admin
2. View Driver List
3. View Delivery Job List
4. Assign Driver
5. Login as Driver
6. View Assigned Jobs
7. Update Delivery Status

---

# Environment Variables

| Variable   | Description               |
| ---------- | ------------------------- |
| PORT       | Backend Port              |
| MONGO_URI  | MongoDB Connection String |
| JWT_SECRET | Secret Key for JWT        |

---

# Future Improvements

* Request Validation
* Global Error Handling
* Refresh Tokens
* Pagination
* Search & Filtering
* Image Upload for POD
* Unit Testing
* Docker Support
* Swagger API Documentation

---

# Notes

* Passwords are securely hashed using **bcrypt**.
* Authentication is implemented using **JWT**.
* MongoDB is used as the primary database.
* The frontend communicates with the backend using **Axios**.
* The application follows a modular architecture with separate folders for controllers, models, routes, middleware, and configuration.
