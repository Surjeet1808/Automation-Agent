const express = require('express');
const OperationController = require('../controllers/operationController');
const { 
    validateOperationMiddleware, 
    validateObjectId, 
    validateQueryParams 
} = require('../middlewares/validation');
const { asyncHandler } = require('../middlewares/errorHandler');

const router = express.Router();

// GET /operations - Get all operations
router.get('/', asyncHandler(OperationController.getAllOperations));

// GET /operations/type/:type - Get operations by type
router.get('/type/:type', 
    validateQueryParams, 
    asyncHandler(OperationController.getOperationsByType)
);

// GET /operations/priority/:priority - Get operations by priority
router.get('/priority/:priority', 
    validateQueryParams, 
    asyncHandler(OperationController.getOperationsByPriority)
);

// GET /operations/frequency/:frequency - Get operations by frequency
router.get('/frequency/:frequency', 
    validateQueryParams, 
    asyncHandler(OperationController.getOperationsByFrequency)
);

// GET /operations/:id - Get single operation by ID
router.get('/:id', 
    validateObjectId, 
    asyncHandler(OperationController.getOperationById)
);

// POST /operations - Create new operation
router.post('/', 
    validateOperationMiddleware, 
    asyncHandler(OperationController.createOperation)
);

// PUT /operations/:id - Update operation
router.put('/:id', 
    validateObjectId, 
    validateOperationMiddleware, 
    asyncHandler(OperationController.updateOperation)
);

// DELETE /operations/:id - Delete operation
router.delete('/:id', 
    validateObjectId, 
    asyncHandler(OperationController.deleteOperation)
);

module.exports = router;