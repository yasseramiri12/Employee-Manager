# 🏢 Employee Manager

> A modern, robust, and secure Employee Management System built with **Laravel 12** and **React 19**.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Laravel](https://img.shields.io/badge/backend-Laravel_12-FF2D20.svg?logo=laravel)
![React](https://img.shields.io/badge/frontend-React_19-61DAFB.svg?logo=react)
![Tailwind CSS](https://img.shields.io/badge/styling-Tailwind_CSS-38B2AC.svg?logo=tailwind-css)

---

## 📖 About

**Employee Manager** is a full-stack application designed to streamline HR operations. It provides a comprehensive dashboard for managing employee records, processing time-off requests, and handling purchase requisitions with a secure, role-based approval workflow.

## ✨ Features

### 👥 User & Employee Management
- **CRUD Operations**: Complete management of employee profiles.
- **Role-Based Access**: Granular permissions for Admins and regular Employees.
- **Authentication**: Secure login and session management powered by **Laravel Sanctum**.

### 📅 Request Management
- **Day-Off Requests**: Employees can request leave; Admins can approve or reject them.
- **Purchase Requests**: Streamlined workflow for internal purchase orders.
- **Status Tracking**: Real-time status updates (Pending, Approved, Rejected).

### 📊 Dashboard & Analytics
- **Visual Insights**: Interactive charts using **Recharts**.
- **Statistics**: Quick overview of total employees, pending requests, and more.

### 🔔 Notifications
- **Email Alerts**: Automated emails for status changes and account updates.

---

## 🛠 Tech Stack

### Backend
- **Framework**: Laravel 12
- **Language**: PHP 8.2+
- **Database**: SQLite (Dev) / MySQL (Prod)
- **Authentication**: Laravel Sanctum

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, Bootstrap 5
- **HTTP Client**: Axios

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- [PHP 8.2+](https://www.php.net/downloads)
- [Composer](https://getcomposer.org/)
- [Node.js 18+](https://nodejs.org/)
- [Git](https://git-scm.com/)

### 1️⃣ Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yasseramiri12/Employee-Manager.git
   cd employee-manager
   ```

2. **Install PHP dependencies**
   ```bash
   composer install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   *Edit `.env` to configure your database settings.*

4. **Run Migrations & Seeders**
   ```bash
   php artisan migrate --seed
   ```

5. **Serve the Application**
   ```bash
   php artisan serve
   ```
   The API will be available at `http://localhost:8000`.

### 2️⃣ Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd employee-manager-frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env.local
   ```
   *Ensure `VITE_API_URL` points to your backend (default: `http://localhost:8000`).*

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

---

## 🔌 API Documentation

### Public Endpoints
| Method | Endpoint               | Description            |
| :---   | :---                   | :---                   |
| `POST` | `/api/login`           | Authenticate user      |
| `POST` | `/api/forgot-password` | Request password reset |

### Protected Endpoints (Bearer Token)
| Method   | Endpoint                  | Description                   |
| :---     | :---                      | :---                          |
| `GET`    | `/api/employees`          | List all employees            |
| `POST`   | `/api/employees`          | Create a new employee         |
| `GET`    | `/api/dayoff-requests`    | View leave requests           |
| `POST`   | `/api/dayoff-requests`    | Submit a leave request        |
| `PUT`    | `/api/requests/{id}/...`  | Approve/Reject requests       |
| `GET`    | `/api/dashboard`          | Fetch dashboard statistics    |

---

## 📂 Project Structure

```
employee-manager/
├── app/                  # Laravel Application Logic
├── database/             # Migrations & Seeders
├── public/               # Static Assets
├── routes/               # API & Web Routes
├── tests/                # PHPUnit Tests
└── employee-manager-frontend/
    ├── src/
    │   ├── components/   # Reusable UI Components
    │   ├── pages/        # Application Views
    │   ├── config/       # App Configuration
    │   └── assets/       # Images & Styles
    └── vite.config.js    # Vite Configuration
```

## 📄 License

This project is licensed under the [MIT License](LICENSE).
