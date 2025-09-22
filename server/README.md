# Operation Server

A Node.js REST API server for managing operations with MongoDB, built using MVC architecture pattern.

## 📁 Project Structure

```
operation-server/
├── src/
│   ├── models/
│   │   └── Operation.js          # MongoDB operation model
│   ├── controllers/
│   │   └── operationController.js # Business logic for operations
│   ├── middlewares/
│   │   ├── validation.js         # Request validation middleware
│   │   └── errorHandler.js       # Error handling middleware
│   ├── routes/
│   │   └── operationRoutes.js    # API route definitions
│   ├── config/
│   │   └── database.js           # Database connection configuration
│   └── utils/
│       └── constants.js          # Application constants
├── server.js                     # Main server file
├── package.json                  # Project dependencies and scripts
├── .env.example                  # Environment variables example
├── .gitignore                    # Git ignore file
└── README.md                     # Project documentation
```

## 🚀 Features

- **Complete CRUD operations** for operations
- **Parent-child operation relationships** with automatic management
- **Data validation** with comprehensive error handling
- **MongoDB integration** with Mongoose ODM
- **MVC architecture** for clean code organization
- **Environment-based configuration**
- **Graceful error handling** and logging
- **RESTful API design**

## 📋 Operation Types

The server supports the following operation types based on your C# implementation:

- `mouse_left_click` - Left mouse click at coordinates
- `mouse_right_click` - Right mouse click at coordinates
- `set_mouse_position` - Set cursor position
- `scroll_vertical` - Vertical scrolling
- `scroll_horizontal` - Horizontal scrolling
- `key_press` - Key press event
- `key_release` - Key release event
- `type_text` - Type text input
- `wait` - Wait/delay operation
- `object` - Container for child operations
- `run_custom_code` - Execute custom code

## 🛠️ Installation

1. **Clone or create the project directory:**
   ```bash
   mkdir operation-server
   cd operation-server
   ```

2. **Create all the files** from the artifacts provided above

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Start MongoDB** (make sure MongoDB is running)

6. **Start the server:**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## 🔧 Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/operations_db
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/operations` | Get all operations |
| GET | `/operations/:id` | Get operation by ID |
| POST | `/operations` | Create new operation |
| PUT | `/operations/:id` | Update operation |
| DELETE | `/operations/:id` | Delete operation |
| GET | `/operations/type/:type` | Get operations by type |
| GET | `/operations/priority/:priority` | Get operations by priority |
| GET | `/operations/frequency/:frequency` | Get operations by frequency |

## 📝 API Usage Examples

### Create a Mouse Click Operation
```bash
POST /operations
Content-Type: application/json

{
  "type": "mouse_left_click",
  "priority": 1,
  "frequency": 3,
  "intValues": [100, 200, 1000]
}
```

### Create a Type Text Operation
```bash
POST /operations
Content-Type: application/json

{
  "type": "type_text",
  "priority": 2,
  "frequency": 1,
  "stringValues": ["Hello World"],
  "intValues": [1000]
}
```

### Create an Object Operation with Child
```bash
POST /operations
Content-Type: application/json

{
  "type": "object",
  "priority": 0,
  "frequency": 5,
  "intValues": ["<child_operation_id>"]
}
```

### Update Operation Frequency
```bash
PUT /operations/:id
Content-Type: application/json

{
  "frequency": 10
}
```

## 🗃️ Data Model

### Operation Schema
```javascript
{
  type: String,           // Operation type (required)
  priority: Number,       // Execution priority (default: 0)
  frequency: Number,      // How many times to perform (default: 1)
  intValues: [Number],    // Integer values for the operation
  stringValues: [String], // String values for the operation
  customCode: String,     // Custom code for run_custom_code type
  childOperations: [ObjectId], // References to child operations
  parentOperation: ObjectId,   // Reference to parent operation
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

## 🧪 Testing

Test the API using curl, Postman, or any HTTP client:

```bash
# Get all operations
curl http://localhost:3000/operations

# Create an operation
curl -X POST http://localhost:3000/operations \
  -H "Content-Type: application/json" \
  -d '{
    "type": "mouse_left_click",
    "priority": 1,
    "frequency": 2,
    "intValues": [100, 200, 500]
  }'

# Health check
curl http://localhost:3000/health
```

## 🔍 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## 🤝 Contributing

1. Follow the existing code structure
2. Add proper validation for new features
3. Include error handling
4. Update documentation

## 📄 License

MIT License