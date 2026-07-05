# LifeEase - Complete Project Report

## 1. Project Overview
**Project Name**: LifeEase  
**Tagline**: Everyday tools for everyday life.  
**Objective**: To build a modern, beginner-friendly, full-stack web application that provides useful calculators and utility tools to solve real-life mathematical and logical problems. 

LifeEase consolidates multiple everyday utilities—from finance to student tools—into a single, high-performance platform. It avoids unnecessary complexity while delivering a premium user experience.

---

## 2. Technology Stack
The application is built using a modern decoupled architecture:

### Frontend (Client-Side)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (for ultra-fast HMR and optimized builds)
- **Styling**: Tailwind CSS v4 (with custom `@custom-variant dark` configuration)
- **Routing**: React Router DOM
- **Form Management**: React Hook Form
- **Icons**: Lucide React
- **API Client**: Axios

### Backend (Server-Side)
- **Framework**: Spring Boot 3 (Java 21)
- **Build Tool**: Gradle
- **Architecture**: Controller-Service-DTO pattern (Clean Architecture)
- **Security**: CORS enabled for cross-origin frontend requests
- **Annotations**: Lombok (for reducing boilerplate)

---

## 3. Architecture & Design Philosophy
LifeEase follows a **Hybrid Execution Model**:
1. **Server-Side Execution**: Complex mathematical logic (like the Smart Bill Splitter) is executed securely on the Spring Boot backend to ensure absolute precision and security.
2. **Client-Side Execution**: Trivial utilities (like Password Generation, Word Counting) are executed instantly on the client side to avoid unnecessary network latency, ensuring the app remains lightning-fast.

### UI/UX Aesthetics
- **Design System**: Built around a custom Tailwind theme featuring vibrant colors (Emerald, Indigo, Rose, Amber).
- **Dark Mode**: Fully implemented responsive dark/light mode toggle.
- **Glassmorphism & Micro-animations**: Extensive use of `animate-in`, `fade-in`, hover effects, and subtle drop shadows to create a premium, "wow-factor" interface.
- **Responsive Layout**: Designed mobile-first, ensuring calculators look stunning on any device size.

---

## 4. Implemented Features (Core Tools)

### Finance Category
- **Smart Bill Splitter**: A full-stack tool that calculates precise splits among friends, accurately distributing GST, Service Charges, and Discounts across custom items. *(Backend Integrated)*
- **EMI Calculator**: Calculates Equated Monthly Installments, total interest, and total payment for loans.
- **GST Calculator**: Quickly adds or removes GST from a given amount with quick-select rate buttons (5%, 12%, 18%, 28%).

### Travel Category
- **Fuel Cost Calculator**: Estimates total trip cost and required fuel volume based on distance, vehicle mileage, and current fuel price. *(Backend Integrated)*

### Health Category
- **BMI Calculator**: Checks Body Mass Index and dynamically color-codes health categories (Underweight, Normal, Overweight, Obese).

### Student Category
- **CGPA Calculator**: Calculates cumulative GPA using dynamic subject rows, supporting standard university grade point scales (O, A+, A, B, etc.).
- **Percentage Calculator**: A dual-mode tool answering "What is X out of Y?" and "What is X% of Y?".

### Converters
- **Currency Converter**: Fetches live exchange rates from an open API (`open.er-api.com`), allowing instant conversion between all global currencies with a quick-swap feature.

### Utilities
- **Password Generator**: Creates strong, secure passwords with customizable length and toggles for uppercase, lowercase, numbers, and symbols. Includes 1-click clipboard copy.
- **Word Counter**: Real-time text analysis counting words, characters, paragraphs, and estimating reading time.
- **Age Calculator**: Calculates exact age in years, months, and days based on Date of Birth.
- **QR Code Generator**: Converts any URL or text into a QR code, featuring a custom script to download the QR code as a PNG file.

### Infrastructure Features
- **Dynamic Catch-All Routing**: An elegant "Coming Soon" page catches any unimplemented tools, ensuring a crash-free user experience.
- **Centralized Data Store**: All tool metadata (icons, paths, descriptions) is managed in a single `tools.ts` file, making the application infinitely scalable.

---

## 5. Setup & Deployment Instructions

### Prerequisites
- Node.js (v18+)
- Java 21 JDK
- Gradle (optional, wrapped via `./gradlew`)

### Running the Backend
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd lifeease-backend
   ```
2. Run the Spring Boot application:
   ```bash
   ./gradlew bootRun
   ```
   *The backend will start on `http://localhost:8080`.*

### Running the Frontend
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd lifeease-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at `http://localhost:5173`.*

---

## 6. Future Scope
While Version 1.0 is highly robust, the architecture is designed to accommodate over 20+ additional tools. Future integrations planned:
- Trip Budget Planner
- Salary/Tax Calculator
- Water Intake & Calories Calculator
- Length, Temperature, and Storage Converters
- Password Strength Checker

## Conclusion
LifeEase stands as a testament to clean architecture and beautiful UI design. By successfully integrating a Spring Boot backend with a highly dynamic React/Vite frontend, the project delivers on its promise: providing fast, reliable, everyday tools for everyday life.
