# NutriSense Health API

AI-powered nutrition and health tracking backend built with **Express.js**, **MongoDB**, and **JWT authentication**.

## Features

- **User Authentication** - Register/login with bcrypt password hashing and JWT tokens
- **Food Database** - Searchable nutritional database with 50+ Indian & international foods
- **Meal Logging** - Track breakfast, lunch, dinner, and snacks with macro breakdown
- **Dashboard** - Daily calorie/macro summaries with 7-day weekly chart data
- **Water Tracking** - Daily water intake logging (glasses and milliliters)
- **AI Chat** - Google Gemini-powered nutrition assistant with fallback responses
- **User Profiles** - Body metrics, fitness goals, dietary preferences, and daily targets

## Project Structure

```
health_repo/
├── config/
│   └── db.js                  # MongoDB connection setup
├── controllers/
│   └── authController.js      # Register, login, getMe handlers
├── middleware/
│   └── auth.js                # JWT authentication middleware
├── models/
│   ├── User.js                # User schema with password hashing
│   ├── Profile.js             # Health/fitness profile schema
│   ├── Food.js                # Food nutritional data schema
│   ├── MealLog.js             # Meal entry tracking schema
│   └── WaterLog.js            # Daily water intake schema
├── routes/
│   ├── auth.js                # POST /register, /login; GET /me
│   ├── profile.js             # GET, PUT /profile
│   ├── foods.js               # GET, POST foods; GET /:id
│   ├── meals.js               # GET, POST, DELETE meals
│   ├── dashboard.js           # GET aggregated daily/weekly data
│   ├── chat.js                # POST AI chat message
│   └── water.js               # GET, POST /add, POST /reset
├── tests/
│   └── setup.js               # Jest + in-memory MongoDB setup
├── server.js                  # Express app entry point
├── seed.js                    # Database seed script
├── seedData.js                # 50+ food items with nutrition data
├── start-dev.js               # Dev startup with in-memory MongoDB
├── jest.config.js             # Jest configuration
├── package.json
├── .env.example               # Environment variable template
├── .gitignore
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (or use in-memory dev mode)

### Installation

```bash
git clone https://github.com/MuvvaVenkataRajaGopal/health.git
cd health
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutrisense
JWT_SECRET=your_secure_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here    # optional
```

### Running

| Command | Description |
|---------|-------------|
| `npm run dev` | Start with in-memory MongoDB (no setup needed) |
| `npm start` | Start with external MongoDB |
| `npm run seed` | Seed food database |
| `npm test` | Run Jest tests |

## API Reference

### Authentication

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Register new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, returns JWT |
| GET | `/api/auth/me` | - | Get current user (auth required) |

### Profile

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | `/api/profile` | - | Get user profile |
| PUT | `/api/profile` | `{ age, gender, height, weight, goal, ... }` | Create/update profile |

### Foods

| Method | Endpoint | Query/Body | Description |
|--------|----------|------------|-------------|
| GET | `/api/foods` | `?search=&category=&page=&limit=` | Search foods |
| POST | `/api/foods` | `{ name, category, calories, ... }` | Add food |
| GET | `/api/foods/:id` | - | Get food by ID |

### Meals

| Method | Endpoint | Body/Query | Description |
|--------|----------|------------|-------------|
| GET | `/api/meals` | `?date=YYYY-MM-DD` | Get meal logs |
| POST | `/api/meals` | `{ foodId, mealType, calories, ... }` | Log a meal |
| DELETE | `/api/meals/:id` | - | Delete meal entry |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Today's totals, weekly breakdown, profile |

### Chat

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/chat` | `{ message }` | AI nutrition advice |

### Water

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | `/api/water` | - | Get today's water log |
| POST | `/api/water/add` | `{ glasses }` | Add water intake |
| POST | `/api/water/reset` | - | Reset today's count |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health status |

## Food Categories

The seed database includes foods in these categories:
`fruits`, `protein`, `grains`, `dairy`, `vegetables`, `fats`, `nuts`, `sweeteners`, `legumes`, `prepared`

## License

MIT
