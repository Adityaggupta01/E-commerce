# E-commerce

A full-stack E-commerce application with separate backend services (`backend` and `backend1`) and a React-based `frontend`.

## Project Structure

- `backend/` — Primary backend service (`config`, `controllers`, `middleware`, `models`, `routes`, `utils`, `app.js`, `server.js`, `check.py`, `pythonshell.js`)
- `backend1/` — Secondary/variant backend service (`config`, `controllers`, `middleware`, `models`, `routes`, `utils`, `app.js`, `server.js`)
- `frontend/` — Client application (`public`, `src/actions`, `src/component` including `Admin`, `Cart`, `CheckoutSteps`, `ConfirmOrder`, `Shipping`, `Home`)

## Configuration (`backend1/config/config.env`)

Create or update `config.env` inside the target backend's `config/` directory:

```env
PORT=4000
DB_URI="mongodb://localhost:27017/Ecommerce"
JWT_SECRET=your_jwt_secret
JWT_EXPURE=5d
COOKIE_EXPIRE=5
SMPT_SERVICE="gmail"
SMPT_MAIL="your_email@gmail.com"
SMPT_PASSWORD="your_app_password"
SMPT_HOST=smtp.gmail.com
SMPT_PORT=465
