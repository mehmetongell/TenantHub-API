# 🏢 TenantHub API (SaaS Core)

> **A robust Multi-Tenant SaaS Backend API featuring strict Data Isolation, Role-Based Access Control (RBAC), and a Scalable Architecture.**

## 📖 About The Project

TenantHub is a backend simulation of a real-world SaaS (Software as a Service) platform. It addresses one of the most complex challenges in backend engineering: **Multi-Tenancy**.

Unlike standard apps where all data is shared, this system ensures that **Company A never accesses Company B's data**, even though they share the same database and API. This is achieved through a custom middleware layer that injects `tenantId` into every database query.

### Key Features

* **🔐 Strict Multi-Tenancy:** Automated data isolation using Discriminator Column strategy. Every request is filtered by `tenantId`.
* **🛡️ Role-Based Access Control (RBAC):**
    * `OWNER`: Full access to company resources and billing.
    * `ADMIN`: Can manage resources but cannot delete the company.
    * `MEMBER`: Read-only access to resources.
* **💎 Atomic Registration (Transactions):** Uses Prisma Transactions to ensure Company and User creation happens simultaneously (Atomicity).
* **🔑 Secure Authentication:** JWT (JSON Web Token) implementation with Bcrypt password hashing.
* **🐳 Containerized Environment:** Fully dockerized PostgreSQL database for consistent development environments.
* **🏗️ Layered Architecture:** Clean separation of concerns (Routes → Controllers → Services → Data Access).
* **💳 Subscription & Payments:** Integrated with **Stripe** for handling monthly subscription plans.

---

## 🛠️ Tech Stack

* **Language:** TypeScript (Strict Mode)
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** PostgreSQL 15
* **ORM:** Prisma
* **Containerization:** Docker & Docker Compose
* **Validation:** Custom Middleware
* **Payments:** Stripe API

---

## ⚡ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

* Node.js (v18 or higher)
* Docker & Docker Compose

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/TenantHub-API.git](https://github.com/YOUR_USERNAME/TenantHub-API.git)
    cd TenantHub-API
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    # Connects to the Docker container on port 5433
    DATABASE_URL="postgresql://myuser:mypassword@localhost:5433/tenanthub?schema=public"
    JWT_SECRET="your_super_secret_key_change_this"
    STRIPE_SECRET_KEY="sk_test_..." # Your Stripe Secret Key
    ```

4.  **Start the Database (Docker)**
    ```bash
    docker compose up -d
    ```

5.  **Run Database Migrations**
    This creates the tables in PostgreSQL using Prisma.
    ```bash
    npx prisma migrate dev --name init
    ```

6.  **Start the Server**
    ```bash
    npm run dev
    ```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Access Level |
| :--- | :--- | :--- | :--- |
| **Auth** | | | |
| `POST` | `/api/v1/auth/register` | Register new Tenant & Owner | Public |
| `POST` | `/api/v1/auth/login` | Login & Receive JWT | Public |
| `GET` | `/api/v1/auth/me` | Get current user info | Authenticated |
| **Products** | | | |
| `GET` | `/api/v1/products` | List products (Tenant filtered) | All Roles |
| `POST` | `/api/v1/products` | Create a new product | Owner, Admin |
| `DELETE` | `/api/v1/products/:id` | Delete a product | **Owner Only** |
| **Payment** | | | |
| `POST` | `/api/v1/subscription/create-checkout` | Create Stripe Checkout Session | Owner Only |

---

## 📂 Project Structure

```text
src/
├── config/         # Database and Environment configurations
├── controllers/    # Handles HTTP requests and responses
├── middlewares/    # Auth guards and Error handling
├── routes/         # API route definitions
├── services/       # Business logic and Database calls (Prisma)
├── utils/          # Helper functions (Password hashing, JWT)
├── types/          # TypeScript type definitions
├── app.ts          # Express app setup
└── server.ts       # Server entry point