require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');
const operationRoutes = require('./src/routes/operationRoutes');
const { errorHandler, notFound } = require('./src/middlewares/errorHandler');
const { DEFAULTS } = require('./src/utils/constants');

const app = express();
const PORT = process.env.PORT || DEFAULTS.PORT;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Health check route
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API routes
app.use('/operations', operationRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Operation Server API',
        version: '1.0.0',
        endpoints: {
            'GET /health': 'Health check',
            'GET /operations': 'Get all operations',
            'GET /operations/:id': 'Get operation by ID',
            'POST /operations': 'Create new operation',
            'PUT /operations/:id': 'Update operation',
            'DELETE /operations/:id': 'Delete operation',
            'GET /operations/type/:type': 'Get operations by type',
            'GET /operations/priority/:priority': 'Get operations by priority',
            'GET /operations/frequency/:frequency': 'Get operations by frequency'
        }
    });
});

// 404 handler for undefined routes
app.use('*', notFound);

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}`);
    console.log('📋 Available routes:');
    console.log('  GET    /health                          - Health check');
    console.log('  GET    /operations                      - Get all operations');
    console.log('  GET    /operations/:id                  - Get operation by ID');
    console.log('  POST   /operations                      - Create new operation');
    console.log('  PUT    /operations/:id                  - Update operation');
    console.log('  DELETE /operations/:id                  - Delete operation');
    console.log('  GET    /operations/type/:type           - Get operations by type');
    console.log('  GET    /operations/priority/:priority   - Get operations by priority');
    console.log('  GET    /operations/frequency/:frequency - Get operations by frequency');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received. Shutting down gracefully...');
    process.exit(0);
});

module.exports = app;