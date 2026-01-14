# Employee Manager

A modern employee management system built with **Laravel 12** (backend) and **React 19** (frontend). Manage employees, day-off requests, and purchase requests with role-based access control.

## Features

- 👥 **Employee Management** - Add, edit, view, and delete employees
- 📅 **Day-Off Requests** - Submit and manage time-off requests
- 🛒 **Purchase Requests** - Create and track purchase requests
- ✅ **Request Approval** - Admin approval/rejection workflow with email notifications
- 📊 **Dashboard** - Visual overview with charts and statistics
- 🔐 **Authentication** - Secure login with Laravel Sanctum
- 📧 **Email Notifications** - Automatic emails for credential and status updates

## Tech Stack

| Component | Technology |
|-----------|------------|
| Backend | Laravel 12, PHP 8.2+ |
| Frontend | React 19, Vite |
| Database | SQLite (default) / MySQL |
| Auth | Laravel Sanctum |
| Styling | Bootstrap 5 |
| Charts | Recharts |

## Getting Started

### Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- SQLite or MySQL

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd employee-manager
   ```

2. **Install PHP dependencies**
   ```bash
   composer install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Run migrations**
   ```bash
   php artisan migrate
   ```

5. **Install frontend dependencies**
   ```bash
   cd employee-manager-frontend
   npm install
   cp .env.example .env.local
   ```

### Running the Application

**Development mode (backend + frontend):**

```bash
# Terminal 1 - Laravel backend
php artisan serve

# Terminal 2 - React frontend
cd employee-manager-frontend
npm run dev
```

Or use the combined dev script:
```bash
composer run dev
```

### Default URLs

- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:5173

## API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | User login |
| POST | `/api/forgot-password` | Password reset request |

### Authenticated (requires Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | List all employees |
| POST | `/api/employees` | Create employee |
| GET | `/api/employees/{id}` | Get employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| GET | `/api/dayoff-requests` | List day-off requests |
| POST | `/api/dayoff-requests` | Create day-off request |
| PUT | `/api/day-off-requests/{id}/approve` | Approve request |
| PUT | `/api/day-off-requests/{id}/reject` | Reject request |
| GET | `/api/purchase-requests` | List purchase requests |
| POST | `/api/purchase-requests` | Create purchase request |
| GET | `/api/dashboard` | Get dashboard data |

## Environment Variables

### Backend (.env)
| Variable | Description |
|----------|-------------|
| `DB_CONNECTION` | Database driver (sqlite, mysql) |
| `MAIL_MAILER` | Email driver (smtp, log) |
| `MAIL_FROM_ADDRESS` | Sender email address |

### Frontend (.env.local)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL |

## Testing

```bash
# Run PHPUnit tests
php artisan test
```

## License

MIT License
