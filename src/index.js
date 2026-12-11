
require("dotenv").config();

const Razorpay = require("razorpay");
const crypto = require("crypto");
const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const session = require("express-session");
const { collection, connectDB } = require("./config");

const app = express();

// Razorpay Configuration
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static files
app.use(express.static("public"));

// View Engine
app.set("view engine", "ejs");

// Session Setup
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        cookie: { maxAge: 1000 * 60 * 30 }
    })
);

// Middleware to protect pages
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    next();
}

// ---------- RAZORPAY PAYMENT ROUTES ----------

// Create Razorpay Order
app.post("/create-order", (req, res, next) => {
    console.log("SHOPMATE CREATE ORDER ROUTE HIT!");
    console.log("Create order request received");

    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            error: "Please login first"
        });
    }

    next();

}, async (req, res) => {

    try {
        console.log("Creating Razorpay order...");

        const options = {
            amount: 19999 * 100,
            currency: "INR",
            receipt: "shopmate_" + Date.now()
        };

        const order = await razorpay.orders.create(options);

        req.session.razorpayOrderId = order.id;

        req.session.save((error) => {
            if (error) {
                console.log("Session error:", error);
                return res.status(500).json({
                    success: false,
                    error: "Session could not be saved"
                });
            }

            console.log("Razorpay order created:", order.id);

            res.json({
                success: true,
                orderId: order.id,
                amount: order.amount,
                currency: order.currency,
                key: process.env.RAZORPAY_KEY_ID
            });
        });

    } catch (error) {
        console.log("Order error:", error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});


// Verify Razorpay Payment
app.post("/verify-payment", requireLogin, async (req, res) => {

    try {
        console.log("Payment verification started");

        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        // Check order ID
        if (razorpay_order_id !== req.session.razorpayOrderId) {
            return res.status(400).json({
                success: false,
                message: "Invalid order"
            });
        }

        // Generate expected signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        // Compare signatures safely
        const signatureBuffer = Buffer.from(razorpay_signature || "");
        const expectedBuffer = Buffer.from(expectedSignature);

        if (
            signatureBuffer.length !== expectedBuffer.length ||
            !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        // Fetch payment details
        const payment = await razorpay.payments.fetch(
            razorpay_payment_id
        );
        console.log("Payment Details:");
console.log("Order ID:", payment.order_id);
console.log("Expected Order ID:", razorpay_order_id);
console.log("Payment Amount:", payment.amount);
console.log("Payment Status:", payment.status);
console.log("Payment ID:", payment.id);

        if (
            payment.order_id !== razorpay_order_id ||
            payment.amount !== 1999900 ||
            payment.status !== "captured"
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment is not captured"
            });
        }

        req.session.razorpayOrderId = null;

        console.log("Payment verified successfully!");

        res.json({
            success: true,
            message: "Payment verified successfully"
        });

    } catch (error) {
        console.log("Verification error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ---------- NORMAL ROUTES ----------

// Login Page
app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/login", (req, res) => {
    res.render("login");
});

// Signup Page
app.get("/signup", (req, res) => {
    res.render("signup");
});

// Payment Success Page
app.get("/payment-success", requireLogin, (req, res) => {
    res.render("payment-success");
});

// Checkout Page
app.get("/checkout", requireLogin, (req, res) => {
    res.render("checkout");
});

// Signup Logic
app.post("/signup", async (req, res) => {
    try {
        const data = {
            name: req.body.username,
            password: req.body.password
        };

        const existingUser = await collection.findOne({
            name: data.name
        });

        if (existingUser) {
            return res.send(
                "User already exists, please choose a different username."
            );
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;

        await collection.insertMany(data);

        res.redirect("/login");

    } catch (error) {
        console.log("Signup error:", error);
        res.send("Error during signup. Try again.");
    }
});

// Login Logic
app.post("/login", async (req, res) => {

    try {
        const user = await collection.findOne({
            name: req.body.username
        });

        if (!user) {
            return res.send("Username not found");
        }

        const isMatch = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!isMatch) {
            return res.send("Wrong password");
        }

        req.session.user = user;

        res.redirect("/home");

    } catch (error) {
        console.log("Login error:", error);
        res.send("Error occurred. Try again.");
    }
});

// Home Page
app.get("/home", requireLogin, (req, res) => {
    res.render("home");
});

// Cart Page
app.get("/cart", requireLogin, (req, res) => {
    res.render("cart");
});

// Logout
app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});


// ---------- SERVER ----------

// Test Route
app.get("/test-route", (req, res) => {
    res.send("SHOPMATE SERVER AND ROUTES ARE WORKING");
});

// Start Server After Database Connection
const port = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB();

        app.listen(port, "0.0.0.0", () => {
            console.log(`Server running on port ${port}`);
            console.log("Razorpay Key ID loaded:", !!process.env.RAZORPAY_KEY_ID);
            console.log("Razorpay Secret loaded:", !!process.env.RAZORPAY_KEY_SECRET);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();