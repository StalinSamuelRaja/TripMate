# TripMate — Travel Planning Website

A professional travel planning website to discover Indian tourist destinations, compare budgets, and find expert travel information.

---

## Technologies Used

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | HTML5, CSS3, Vanilla JS |
| Backend   | Node.js, Express.js     |
| Database  | MongoDB (via Mongoose)  |

### Frontend Libraries (CDN — no install required)
| Library        | Version | Purpose              |
|---------------|---------|----------------------|
| Font Awesome   | 6.5.1   | Icons               |
| Swiper.js      | 11      | Destination carousel |
| AOS            | 2.3.4   | Scroll animations    |
| Google Fonts   | —       | Poppins typeface     |

---

## Folder Structure

```
TRIPMATE/
├── frontend/
│   ├── index.html
│   ├── pages/
│   │   ├── explore.html
│   │   └── destination-details.html
│   ├── css/
│   │   ├── main.css              ← Design system (variables, base, buttons)
│   │   ├── components.css        ← Navbar, footer, destination cards
│   │   ├── home.css              ← Home page styles
│   │   ├── explore.css           ← Explore page styles
│   │   ├── destination-details.css
│   │   └── responsive.css        ← All media queries
│   └── js/
│       ├── config/api.js         ← API base URL & fetch wrapper
│       ├── services/destinationService.js
│       ├── components/
│       │   ├── navbar.js
│       │   └── destinationCard.js
│       ├── pages/
│       │   ├── home.js
│       │   ├── explore.js
│       │   └── destination-details.js
│       └── utils/helpers.js
│
├── backend/
│   ├── server.js                 ← Express entry point
│   ├── config/database.js        ← MongoDB connection
│   ├── models/
│   │   ├── Destination.js
│   │   ├── Package.js
│   │   └── Review.js
│   ├── controllers/
│   │   ├── destinationController.js
│   │   ├── packageController.js
│   │   └── reviewController.js
│   ├── routes/
│   │   ├── destinationRoutes.js
│   │   ├── packageRoutes.js
│   │   └── reviewRoutes.js
│   ├── seed.js                   ← Populate DB with sample data
│   └── package.json
│
├── .env                          ← Your actual credentials (never commit)
├── .env.example                  ← Template for .env
├── .gitignore
└── README.md
```

---

## Installation & Setup

### 1. Prerequisites
- Node.js v18 or later
- MongoDB (local) **or** a MongoDB Atlas account

### 2. Clone & install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

```bash
# Copy the template
copy .env.example .env
```

Open `.env` and set your MongoDB URI:

```env
MONGODB_URI=mongodb://localhost:27017/tripmate
# or for Atlas:
# MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/tripmate
PORT=5000
```

### 4. Seed the database

```bash
cd backend
npm run seed
```

This inserts 12 destinations, 5 packages, and 6 reviews.

### 5. Start the backend server

```bash
cd backend
npm run dev      # development (nodemon)
# or
npm start        # production
```

The server starts at **http://localhost:5000** and serves the frontend automatically.

### 6. Open the website

Navigate to **http://localhost:5000** in your browser.

---

## API Endpoints

| Method | Endpoint                           | Description                           |
|--------|------------------------------------|---------------------------------------|
| GET    | `/api/destinations`                | All destinations (supports filters)   |
| GET    | `/api/destinations/featured`       | Featured destinations (home slider)   |
| GET    | `/api/destinations/search?q=`      | Search by name / state / category     |
| GET    | `/api/destinations/:id`            | Single destination details            |
| GET    | `/api/packages`                    | Featured travel packages              |
| GET    | `/api/reviews`                     | Featured testimonials                 |
| GET    | `/api/health`                      | Server health check                   |

### Query Parameters for `/api/destinations`

| Param      | Example          | Description             |
|------------|-----------------|-------------------------|
| `category` | `Hill Station`   | Filter by category      |
| `state`    | `Kerala`         | Filter by state         |
| `sort`     | `budget_asc`     | Sort option             |
| `search`   | `ooty`           | Text search             |
| `page`     | `1`              | Page number             |
| `limit`    | `9`              | Results per page        |

---

## Environment Variables

| Variable      | Description               | Default                              |
|---------------|---------------------------|--------------------------------------|
| `MONGODB_URI` | MongoDB connection string  | `mongodb://localhost:27017/tripmate` |
| `PORT`        | Backend server port        | `5000`                               |
| `NODE_ENV`    | Environment               | `development`                        |

---

## Modules

### Module 1 — Home Page
- Transparent navbar with scroll-to-solid effect
- Hero section with search and CTA
- Popular destinations carousel (Swiper.js)
- Featured packages grid
- Why Choose TripMate feature cards
- Testimonials grid
- CTA banner
- Footer

### Module 2 — Explore Destinations
- Filter by category, state, sort
- Keyword search with debounce
- Category quick-filter pills synced to select
- Responsive destinations grid
- Load More pagination
- URL query param support (from home search)

### Module 3 — Destination Details
- Full-width parallax hero
- Image gallery with thumbnails and lightbox
- Attractions grid
- Numbered travel tips
- Sticky sidebar with quick info

---

## Notes

- The `.env` file is in `.gitignore` — never commit it.
- Run `npm run seed` once after setting up MongoDB to populate data.
- All frontend image assets use Unsplash CDN URLs — internet required.
- The frontend is served as static files from the Express backend at port 5000.
