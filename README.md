# Event Registration Platform

A full-stack event registration web application with JWT authentication.

## 🚀 Tech Stack

### Backend
- Spring Boot 3.2.0
- Spring Security + JWT
- MySQL Database
- Maven

### Frontend
- React 18
- Vite
- React Router DOM
- Axios

## 🌟 Features

- ✅ User Authentication (Sign Up / Login)
- ✅ JWT-based Authorization
- ✅ Event Listing
- ✅ Event Registration (Protected)
- ✅ Auto-fill User Details
- ✅ Modern Dark Theme UI
- ✅ Glassmorphism Design
- ✅ Responsive Layout

## 📦 Local Development

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL (via Docker)
- Maven

### Backend Setup

```bash
# Start MySQL database
docker-compose up -d

# Run backend
cd backend
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

### Frontend Setup

```bash
# Install dependencies
cd frontend
npm install

# Run development server
npm run dev
```

Frontend runs on: http://localhost:5175

### Seed Database

```powershell
Invoke-WebRequest -Uri "http://localhost:8080/api/events" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"name": "Tech Hackathon 2024", "description": "A hackathon for developers", "date": "2024-12-01T10:00:00", "location": "San Francisco", "price": 0.0}'
```

## 🌐 Deployment

### Backend: Render
- Configured via `render.yaml`
- MySQL database included
- Auto-deploys from GitHub

### Frontend: Netlify
- Configured via `netlify.toml`
- Auto-deploys from GitHub
- SPA routing enabled

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 🔐 Environment Variables

### Backend (Render)
```
DATABASE_URL=<mysql-url>
DB_USERNAME=event_user
DB_PASSWORD=<password>
JWT_SECRET=<secret-key>
FRONTEND_URL=<netlify-url>
```

### Frontend (Netlify)
```
VITE_API_URL=<backend-api-url>
```

## 📝 API Endpoints

### Public
- `GET /api/events` - List all events
- `POST /api/auth/signup` - Create account
- `POST /api/auth/signin` - Login

### Protected (Requires JWT)
- `POST /api/tickets/register/{eventId}` - Register for event

## 🎨 UI Preview

- Dark gradient background
- Glassmorphic cards
- Smooth animations
- Modern SaaS design

## 📄 License

MIT

## 👤 Author

Trishi Rajeev
