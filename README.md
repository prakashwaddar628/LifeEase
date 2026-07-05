# LifeEase

**Everyday tools for everyday life.**

LifeEase is a modern, lightweight, full-stack web application that provides useful calculators and utility tools to solve real-life problems.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS v4, React Router, React Hook Form
- **Backend**: Java 21, Spring Boot 3, Spring Web
- **Architecture**: Clean, modular, and RESTful. 

## Features
- **Smart Bill Splitter**: Effortlessly split bills including GST, service charges, and discounts.
- **Fuel Cost Calculator**: Accurately estimate your travel expenses before hitting the road.
- **Dozens of Utilities**: EMI Calculators, BMI Checkers, Password Generators, and more!
- **Dark Mode Ready**: A beautiful UI that respects your system preferences.

## Running the Project Locally

### 1. Start the Backend (Spring Boot)
Ensure you have Java 21 installed.
```bash
cd lifeease-backend
./gradlew bootRun
```
The backend will run on `http://localhost:8080`.

### 2. Start the Frontend (React + Vite)
Ensure you have Node.js installed.
```bash
cd lifeease-frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`.

## Architecture Details
The application follows standard SOLID principles. The mathematical logic for complex tools is processed on the backend via REST endpoints, while simpler utilities are executed instantly on the client side.
