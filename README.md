# FinEdge - Personal Finance Management API

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Node Version](https://img.shields.io/badge/node-%3E%3D14.0-brightgreen)
![License](https://img.shields.io/badge/license-ISC-blue)

A comprehensive REST API for personal finance management built with Node.js, Express, and MongoDB. FinEdge helps users track transactions, manage budgets, and set savings goals with built-in security features including JWT authentication and rate limiting.

## 🚀 Features

### Core Functionality

- 🔐 **User Authentication** - Secure registration and login with JWT tokens
- 💰 **Transaction Management** - Create, read, update, and delete financial transactions
- 💳 **Budget Management** - Set budgets and track spending against them
- 🎯 **Savings Goals** - Define and monitor savings targets
- 📊 **Transaction Summary** - Get insights into transaction data

### Security & Performance

- 🔒 **JWT Authentication** - Secure token-based authentication
- ⚡ **Rate Limiting** - Protect against abuse with configurable request limits
  - 5 requests/15 min for authentication endpoints
  - 100 requests/15 min for general endpoints
- 🛡️ **Password Hashing** - Bcrypt encryption for secure password storage
- 🚨 **Error Handling** - Comprehensive error middleware
- ✅ **Input Validation** - Request body validation for all endpoints

### Developer Experience

- 🧪 **Comprehensive Testing** - Jest test suite with 100+ test cases
- 📖 **Complete Documentation** - API docs and testing guides
- 🔄 **Hot Reload** - Nodemon for development convenience
- 📝 **Environment Configuration** - Easy setup with .env files

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Running Tests](#running-tests)
- [Rate Limiting](#rate-limiting)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## 🛠️ Tech Stack

| Technology             | Purpose            | Version |
| ---------------------- | ------------------ | ------- |
| **Node.js**            | JavaScript runtime | 14+     |
| **Express**            | Web framework      | 5.2.1   |
| **MongoDB**            | NoSQL database     | 9.1.6   |
| **Mongoose**           | MongoDB ODM        | 9.1.6   |
| **JWT**                | Authentication     | 9.0.3   |
| **Bcrypt**             | Password hashing   | 6.0.0   |
| **express-rate-limit** | Rate limiting      | 7.1.5   |
| **Jest**               | Testing framework  | 29.7.0  |
| **Nodemon**            | Development server | 3.1.11  |

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/venkateshkongari41/FinEdge.git
   cd FinEdge
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment files**

   Create `.env` file in the root directory:

   ```env
   DB_NAME=finedge
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

   Create `.env.test` file for testing:

   ```env
   DB_NAME=finedge_test
   MONGO_URI=mongodb://localhost:27017/
   JWT_SECRET=test_jwt_secret
   NODE_ENV=test
   ```

4. **Start the server**

   ```bash
   npm start
   ```

   The API will be available at `http://localhost:3000`

## 📁 Project Structure

```
FinEdge/
├── src/
│   ├── app.js                          # Main application file
│   ├── Controllers/
│   │   ├── AuthController.js           # Authentication logic
│   │   ├── TransactionController.js    # Transaction CRUD operations
│   │   ├── BudgetController.js         # Budget management
│   │   └── __tests__/                  # Controller tests
│   ├── Models/
│   │   ├── UserModel.js                # User schema
│   │   ├── TransactionModel.js         # Transaction schema
│   │   ├── BudgetModel.js              # Budget schema
│   │   └── __tests__/                  # Model tests
│   ├── Routes/
│   │   ├── AuthRoute.js                # Auth endpoints
│   │   ├── TransactionRoute.js         # Transaction endpoints
│   │   └── BudgetRoute.js              # Budget endpoints
│   ├── Middleware/
│   │   ├── AuthMiddleware.js           # JWT verification
│   │   ├── ErrorMiddleware.js          # Error handling
│   │   ├── RateLimitMiddleware.js      # Rate limiting
│   │   └── __tests__/                  # Middleware tests
│   ├── Services/                       # Business logic (extensible)
│   ├── Utils/                          # Utility functions
│   └── Data/                           # Data processing
├── jest.config.js                      # Jest configuration
├── jest.setup.js                       # Jest setup file
├── package.json                        # Dependencies
├── .env                                # Environment variables
├── .env.test                           # Test environment variables
├── RATE_LIMITING_README.md             # Rate limiting documentation
├── TESTING_GUIDE.md                    # Testing documentation
└── README.md                           # This file
```

## 📡 API Endpoints

### Authentication Endpoints

| Method | Endpoint          | Description         | Rate Limit |
| ------ | ----------------- | ------------------- | ---------- |
| POST   | `/users/register` | Register a new user | 5/15min    |
| POST   | `/users/login`    | Login user          | 5/15min    |

**Request Examples:**

Register:

```bash
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "securePassword123"
  }'
```

Response:

```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "username": "john_doe",
    "preferences": {
      "currency": "USD"
    }
  }
}
```

### Transaction Endpoints

All transaction endpoints require JWT authentication.

| Method | Endpoint                | Description             | Rate Limit |
| ------ | ----------------------- | ----------------------- | ---------- |
| POST   | `/transactions`         | Create a transaction    | 100/15min  |
| GET    | `/transactions`         | Get all transactions    | 100/15min  |
| GET    | `/transactions/:id`     | Get transaction by ID   | 100/15min  |
| PATCH  | `/transactions/:id`     | Update a transaction    | 100/15min  |
| DELETE | `/transactions/:id`     | Delete a transaction    | 100/15min  |
| GET    | `/transactions/summary` | Get transaction summary | 100/15min  |

**Example: Create Transaction**

```bash
curl -X POST http://localhost:3000/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "description": "Grocery shopping",
    "amount": 50.00,
    "category": "Food",
    "type": "expense",
    "date": "2025-02-10"
  }'
```

### Budget Endpoints

All budget endpoints require JWT authentication.

| Method | Endpoint           | Description             | Rate Limit |
| ------ | ------------------ | ----------------------- | ---------- |
| POST   | `/budgets`         | Create a budget         | 100/15min  |
| GET    | `/budgets`         | Get all budgets         | 100/15min  |
| POST   | `/budgets/savings` | Add savings target      | 100/15min  |
| GET    | `/budgets/savings` | Get all savings targets | 100/15min  |

**Example: Create Budget**

```bash
curl -X POST http://localhost:3000/budgets \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "category": "Food",
    "limit": 500,
    "month": "02",
    "year": "2025"
  }'
```

### Health Check

| Method | Endpoint  | Description      |
| ------ | --------- | ---------------- |
| GET    | `/health` | Check API status |

```bash
curl http://localhost:3000/health
# Response: {"status": "OK"}
```

## ⚙️ Environment Variables

### Development (.env)

```env
# Database Configuration
DB_NAME=finedge
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Node Environment
NODE_ENV=development
```

### Testing (.env.test)

```env
# Database Configuration
DB_NAME=finedge_test
MONGO_URI=mongodb://localhost:27017/

# JWT Configuration
JWT_SECRET=test_jwt_secret

# Node Environment
NODE_ENV=test
```

**Important**: Never commit `.env` files to version control. Add them to `.gitignore`.

## 🧪 Running Tests

FinEdge includes a comprehensive test suite with Jest covering controllers, models, middleware, and routes.

### Run All Tests

```bash
npm test
```

### Watch Mode (Auto-rerun on changes)

```bash
npm run test:watch
```

### Coverage Report

```bash
npm run test:coverage
```

### Test Structure

Tests are organized in `__tests__` directories alongside their source files:

```
src/
├── Controllers/__tests__/
│   ├── AuthController.test.js
│   ├── BudgetController.test.js
│   └── TransactionController.test.js
├── Models/__tests__/
│   └── Models.test.js
└── Middleware/__tests__/
    ├── AuthMiddleware.test.js
    └── ErrorMiddleware.test.js
```

### Example Test

```javascript
describe("AuthController", () => {
  it("should register a new user", async () => {
    const response = await request(app).post("/users/register").send({
      username: "testuser",
      password: "password123",
    });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe("User registered successfully");
  });
});
```

For detailed testing documentation, see [TESTING_GUIDE.md](TESTING_GUIDE.md).

## 🔐 Rate Limiting

Rate limiting protects the API from abuse and brute force attacks. Different endpoints have different limits:

### Rate Limit Configuration

| Endpoint Group | Requests | Time Window | Purpose                     |
| -------------- | -------- | ----------- | --------------------------- |
| Authentication | 5        | 15 minutes  | Prevent brute force attacks |
| General API    | 100      | 15 minutes  | General abuse prevention    |

### Rate Limit Response

When a client exceeds the rate limit, they receive a 429 status:

```json
{
  "success": false,
  "message": "Too many requests. Please try again later.",
  "retryAfter": 1707600000000
}
```

Response headers include:

```
RateLimit-Limit: 100
RateLimit-Remaining: 99
RateLimit-Reset: 1707600000
```

### Customizing Rate Limits

Edit [src/Middleware/RateLimitMiddleware.js](src/Middleware/RateLimitMiddleware.js):

```javascript
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Time window
  max: 100, // Request limit
  // ... other options
});
```

For complete rate limiting documentation, see [RATE_LIMITING_README.md](RATE_LIMITING_README.md).

## 💻 Development

### Running in Development Mode

```bash
npm start
```

The server runs on `http://localhost:3000` with hot-reload enabled via Nodemon.

### Project Scripts

```bash
npm start              # Start development server
npm test              # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

### Making API Requests

Use any HTTP client:

**cURL:**

```bash
curl -X GET http://localhost:3000/health
```

**VS Code REST Client:**
Create a `.rest` file and use the REST Client extension:

```http
GET http://localhost:3000/health
Authorization: Bearer YOUR_TOKEN
```

**Postman:**
Import and test endpoints directly in Postman.

### Debugging

Enable debug logs in development:

```bash
DEBUG=* npm start
```

## 📝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/FinEdge.git
   ```

2. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Add tests for new functionality
   - Update documentation as needed

4. **Commit your changes**

   ```bash
   git commit -m "Add your feature description"
   ```

5. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Describe your changes clearly
   - Link any related issues
   - Ensure all tests pass

### Coding Standards

- Use 2-space indentation
- Follow ESLint rules
- Write meaningful variable and function names
- Add comments for complex logic
- Write tests for all new features

### Testing Requirements

All new features must include:

- Unit tests for business logic
- Integration tests for endpoints
- Test coverage of at least 80%

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: MongoDB connection error
```

**Solution:**

- Verify MongoDB is running
- Check connection string in `.env`
- Ensure network access in MongoDB Atlas

### JWT Token Invalid

```
Error: Invalid token
```

**Solution:**

- Ensure token is sent in Authorization header
- Check token hasn't expired
- Verify JWT_SECRET matches

### Port 3000 Already in Use

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000    # Windows
```

### Rate Limited

```
Error: Too many requests
```

**Solution:**

- Wait for the rate limit window to reset (15 minutes)
- Check response headers for reset time
- For development, adjust limits in RateLimitMiddleware.js

## 📚 Additional Resources

- [Testing Guide](TESTING_GUIDE.md) - Comprehensive testing documentation
- [Rate Limiting Guide](RATE_LIMITING_README.md) - Rate limiting configuration
- [Quick Reference](QUICK_REFERENCE.md) - Quick command reference
- [Express Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Documentation](https://jwt.io/)

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Venkatesh Kongari**

- GitHub: [@venkateshkongari41](https://github.com/venkateshkongari41)
- Repository: [FinEdge](https://github.com/venkateshkongari41/FinEdge)

## 🙏 Acknowledgments

- Express.js community
- Mongoose ORM
- Jest testing framework
- All contributors and users

## 📞 Support

For issues, questions, or suggestions:

- Open an [issue](https://github.com/venkateshkongari41/FinEdge/issues)
- Check existing documentation
- Review test examples

---

**Happy coding! 🎉**

_Last updated: February 10, 2025_
