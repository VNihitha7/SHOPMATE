# ShopMate | Full-Stack E-Commerce Platform

A modern full-stack e-commerce web application built to deliver a seamless online shopping experience through secure user authentication, shopping cart management, streamlined checkout, and integrated online payments.

---

## Overview

**ShopMate** is a web-based e-commerce platform developed using Node.js, Express.js, MongoDB, and EJS. It provides essential online shopping functionality through an interactive user interface and a server-side application.

The application brings together user management, product shopping, cart operations, and payment processing into a unified platform, demonstrating the implementation of core full-stack web development concepts.

## Key Features

- **User Authentication:** User registration, login, and session-based authentication.
- **Product Browsing:** Explore available products through the shopping interface.
- **Shopping Cart Management:** Add products and manage cart contents.
- **Checkout:** Collect delivery information and initiate the checkout process.
- **Payment Integration:** Razorpay integration for online payment processing.
- **Payment Verification:** Server-side payment signature verification.
- **Database Management:** MongoDB integration for persistent application data.
- **Dynamic Rendering:** EJS templates for server-rendered web pages.

## Technology Stack

| Layer           | Technologies                             |
| --------------- | ---------------------------------------- |
| Frontend        | HTML5, CSS3, JavaScript                  |
| Templating      | EJS                                      |
| Backend         | Node.js, Express.js                      |
| Database        | MongoDB, Mongoose                        |
| Authentication  | Express Sessions, bcrypt (if configured) |
| Payment Gateway | Razorpay                                 |
| Version Control | Git, GitHub                              |

## Application Architecture

ShopMate follows a client-server architecture:

1. **Presentation Layer:** HTML, CSS, JavaScript, and EJS provide the user interface.
2. **Application Layer:** Node.js and Express.js handle application logic, authentication, cart operations, and payment requests.
3. **Data Layer:** MongoDB stores application data, accessed through Mongoose.
4. **Payment Layer:** Razorpay processes payment requests, while the backend verifies payment signatures.

## Project Structure

```text
SHOPMATE/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── src/
│   ├── config.js
│   └── index.js
│
├── views/
│   └── *.ejs
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

*The directory structure above represents the main application organization. Individual filenames and subdirectories may vary.*

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Ensure that the following are installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account or a local MongoDB instance
- [Razorpay](https://razorpay.com/) account for payment testing

### 1. Clone the Repository

```bash
git clone https://github.com/VNihitha7/SHOPMATE.git
```

### 2. Navigate to the Project Directory

```bash
cd SHOPMATE
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project's root directory.

```env
PORT=5000
mongodb=YOUR_MONGODB_CONNECTION_STRING
RAZORPAY_KEY_ID=YOUR_RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_RAZORPAY_KEY_SECRET
```

Replace the placeholder values with your credentials. Ensure that the variable names match those referenced in the application code.

### 5. Run the Application

```bash
npm start
```

Open the application in your browser:

```text
http://localhost:5000
```

## Payment Workflow

ShopMate integrates Razorpay to facilitate online payment processing.

The payment workflow consists of:

1. Initiating checkout from the application.
2. Creating a payment order through the Express backend.
3. Opening Razorpay Checkout.
4. Processing the payment response.
5. Verifying the payment signature on the server.
6. Displaying the appropriate payment result.

**Security:** Payment verification is performed on the backend. Razorpay credentials are maintained as environment variables and must never be committed to the repository.

*Note: Use Razorpay Test Mode credentials during development and testing.*

## Security and Configuration

- Sensitive credentials are managed through environment variables.
- `.env` is excluded from version control.
- `node_modules/` is excluded from the repository.
- Payment signatures are verified server-side.
- Database access is configured separately from application routes.

## Future Scope

The platform can be extended with additional capabilities:

- Product search, filtering, and category-based navigation.
- Product reviews and ratings.
- Order history and order tracking.
- User profile and address management.
- Administrative dashboard and inventory management.
- Enhanced payment status and order lifecycle management.
- Production deployment and performance optimization.

## Learning Outcomes

This project demonstrates practical implementation of:

- Full-stack web application development.
- RESTful routing and server-side request handling.
- Database connectivity and data modeling.
- User authentication and session management.
- Third-party payment gateway integration.
- Environment-based configuration and version control.

## Author

**V. Nihitha**
B.Tech, Computer Science and Engineering
Shri Vishnu Engineering College for Women

**GitHub:** [VNihitha7](https://github.com/VNihitha7)

---

\<p align="center">   \<strong>ShopMate\</strong>\<br/>   Simplifying the Online Shopping Experience. \</p>
