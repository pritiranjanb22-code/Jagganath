# Project Execution & Steering Plan: Jagannath Grocery Shop

## 1. Project Objective
Build and run a complete, responsive full-stack grocery shopping application locally that is accessible across devices (laptops, tablets, mobile phones) over local network and easily deployable.

---

## 2. Architecture Overview

### Backend (`/backend`)
- **Runtime & Framework:** Node.js, Express.js
- **Database:** PostgreSQL (with graceful fallback/mock seed support for local testing)
- **Authentication:** JWT & bcrypt
- **Modules & Routes:**
  - Auth (`/api/auth`) — Register, Login, Logout
  - Users (`/api/users`) — User profile & admin user management
  - Products (`/api/products`) — Catalog, search, category filters, CRUD
  - Orders (`/api/orders`) — Cart checkout, order history & updates
  - Deliveries (`/api/deliveries`) — Delivery status tracking & assignment
  - Audit Logs (`/api/audit`) — Operations audit trail

### Frontend (`/frontend`)
- **Stack:** React 19, Vite, Tailwind CSS, Lucide Icons, Axios, React Router
- **Responsive Design:** Mobile-first layout with bottom navigation for mobile and header navigation for desktop/laptop
- **Key Features:**
  - Product catalog browsing with live search and category pills
  - Interactive cart drawer & checkout modal
  - User authentication (login/register) modal & token management
  - Order history & delivery status tracking
  - Admin/Store manager panel for product and order status updates

---

## 3. Milestones & Task Breakdown

### Milestone 1: Backend Fixes & Verification [COMPLETED]
- [x] Create missing `backend/controllers/audit.controller.js`
- [x] Create missing `backend/routes/audit.routes.js`
- [x] Fix module exports and validation middleware in backend

### Milestone 2: Database & Seed Configuration [COMPLETED]
- [x] Define SQL schema in `backend/models/database.sql`
- [x] Set up database pool configuration and sample seed products

### Milestone 3: Frontend Scaffolding & Design [COMPLETED]
- [x] Scaffold Vite + React app in `/frontend`
- [x] Install dependencies (`tailwindcss`, `react-router-dom`, `axios`, `lucide-react`)
- [x] Configure mobile & desktop responsive UI layout

### Milestone 4: Frontend & Backend API Integration [IN PROGRESS]
- [ ] Connect React components with backend endpoints (`/api/auth`, `/api/products`, `/api/orders`, `/api/deliveries`)
- [ ] Add interactive Cart state with persistent storage
- [ ] Add Order placement & live delivery tracking views
- [ ] Add Admin management view for inventory and order status

### Milestone 5: Local Multi-Device & Network Access [PENDING]
- [ ] Configure Vite host exposure (`--host 0.0.0.0`)
- [ ] Configure backend CORS to accept local network IPs (`192.168.x.x`)
- [ ] Provide QR code / network link instructions for mobile phone access

### Milestone 6: Deployment & Run Scripts [PENDING]
- [ ] Add root development run script (`npm start` to run both backend and frontend concurrently)
- [ ] Provide production deployment guides for local server, Cloudflare Tunnel/ngrok, and cloud hosting (Render/Vercel/Railway)

---

## 4. Multi-Device Access Information
- **Local Host:** `http://localhost:5173`
- **Network Host (Mobile & Other Laptops on Same Wi-Fi):** `http://192.168.31.210:5173`
- **Backend API:** `http://192.168.31.210:5000/api`
