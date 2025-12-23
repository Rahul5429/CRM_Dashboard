📊 ICICI CRM Dashboard – Full MERN Stack Project

#MERN #CRM #BankingTech #FullStackDevelopment #ICICIBank #CampusPlacement #ManagerI

A full-stack CRM (Customer Relationship Management) Dashboard built using the MERN stack (MongoDB, Express, React, Node.js).
The project simulates real-world banking CRM systems used by relationship managers to manage customers, follow-ups, and business growth.

🚀 Project Overview

##CustomerExperience #RelationshipManagement #SalesOrientation

In banking organizations like ICICI Bank, relationship managers handle multiple customers, sales leads, and service interactions.
This project provides a secure, centralized dashboard where authorized managers can:

Log in securely

Add and view customers

Track customer data in real time

Improve service quality and long-term relationships

🧩 Key Features

#Authentication #CRM #SecureSystems

🔐 Authentication

#JWT #Security #AccessControl

User Register & Login

JWT-based authentication

Protected routes for authorized users only

📋 CRM Dashboard

#Dashboard #CustomerManagement

Customer statistics view

Add and manage customers

Dynamic updates without page reload

⚡ Real-Time Updates

#ReactState #UX

Immediate UI refresh after adding customers

Live metrics update

🔒 Secure Backend APIs

#BackendSecurity #APIs

JWT middleware for route protection

Password hashing using bcrypt

🛠️ Tech Stack

#TechStack #WebDevelopment

Frontend

#React #Vite #Axios #JavaScript

React (with Vite)

Axios for API communication

Inline CSS styling

Backend

#NodeJS #ExpressJS #MongoDB

Node.js & Express.js

MongoDB with Mongoose

JWT Authentication

bcrypt password encryption

Tools

#Git #GitHub #Postman #VSCode

📁 Project Structure

#CleanArchitecture #ScalableDesign

crm-dashboard/
│
├── client/ # Frontend (React + Vite)
├── server/ # Backend (Node + Express)
├── README.md
└── .gitignore

🎨 FRONTEND (CLIENT)

#FrontendDevelopment #UIUX

📂 Folder Structure

#ReactStructure

client/
│
├── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── StatsCard.jsx
│ │ ├── CustomerForm.jsx
│ │ └── CustomerList.jsx
│ │
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ └── Dashboard.jsx
│ │
│ ├── services/
│ │ └── api.js
│ │
│ ├── App.jsx
│ └── main.jsx
│
└── package.json

🎯 Frontend Features

#UserInterface #CustomerFirst

Secure login & registration

CRM dashboard with live customer updates

Add customer form

Logout functionality

▶️ Run Frontend

#LocalDevelopment

cd client
npm install
npm run dev

Runs at:
http://localhost:5173

🧠 BACKEND (SERVER)

#BackendDevelopment #APIDesign

📂 Folder Structure

#NodeArchitecture

server/
│
├── config/
│ └── db.js
├── models/
│ ├── User.js
│ └── Customer.js
├── controllers/
│ ├── authController.js
│ └── customerController.js
├── routes/
│ ├── authRoutes.js
│ └── customerRoutes.js
├── middleware/
│ └── authMiddleware.js
├── server.js
├── package.json
└── .env

🔐 Backend Features

#AuthenticationFlow #SecureAPIs

User registration with encrypted passwords

Login with JWT token

Protected customer APIs

MongoDB-based data storage

▶️ Run Backend

#ServerSetup

cd server
npm install
node server.js

Runs at:
http://localhost:5000

🔗 API Endpoints

#RESTAPI #CRUD

Auth

POST /api/auth/register

POST /api/auth/login

Customers

GET /api/customers

POST /api/customers

🧪 Testing

#Postman #APITesting

APIs tested using Postman

JWT token passed in request headers

🎓 Learning Outcomes

#SkillDevelopment #HandsOnLearning

Full MERN stack development

JWT authentication implementation

CRM workflow understanding

Secure API design

Remapped tech skills to banking use cases

💼 Relevance to Banking

#RelationshipManager

This project aligns with Manager I responsibilities:

Customer relationship management

Secure customer data handling

Sales support & follow-ups

Business process understanding

🧠 Interview One-Liner

#InterviewReady

“This project simulates a banking CRM system where authorized managers manage customer data securely using a MERN-based dashboard.”

🔮 Future Enhancements

#Scalability #Roadmap

Edit/Delete customers

Complaint management module

Charts & analytics

Role-based access control

Cloud deployment

👤 Author

#IITJammu #AspiringBanker

Rahul Kumar
B.Tech, IIT Jammu

