const { OPERATION_TYPES } = require('../utils/constants');

// Helper function to validate operation data
const validateOperationData = (data) => {
    if (!data.type || !OPERATION_TYPES.includes(data.type.toLowerCase())) {
        throw new Error(`Invalid operation type. Must be one of: ${OPERATION_TYPES.join(', ')}`);
    }

    // Validate required fields based on operation type
    switch (data.type.toLowerCase()) {
        case 'mouse_left_click':
        case 'mouse_right_click':
        case 'set_mouse_position':
            if (!data.intValues || data.intValues.length < 2) {
                throw new Error(`${data.type} requires at least 2 integer values (x, y coordinates)`);
            }
            break;
        case 'scroll_vertical':
        case 'scroll_horizontal':
            if (!data.intValues || data.intValues.length < 3) {
                throw new Error(`${data.type} requires at least 3 integer values (x, y, delta)`);
            }
            break;
        case 'key_press':
        case 'key_release':
        case 'wait':
            if (!data.intValues || data.intValues.length < 1) {
                throw new Error(`${data.type} requires at least 1 integer value`);
            }
            break;
        case 'type_text':
            if (!data.stringValues || data.stringValues.length < 1) {
                throw new Error('type_text requires at least 1 string value');
            }
            break;
        case 'run_custom_code':
            if (!data.customCode) {
                throw new Error('run_custom_code requires customCode field');
            }
            break;
        case 'object':
            // Object type can have child operations
            break;
    }

    // Validate frequency if provided
    if (data.frequency !== undefined) {
        if (!Number.isInteger(data.frequency) || data.frequency < 1) {
            throw new Error('Frequency must be a positive integer greater than 0');
        }
    }

    // Validate priority if provided
    if (data.priority !== undefined && !Number.isInteger(data.priority)) {
        throw new Error('Priority must be an integer');
    }

    return true;
};

// Middleware to validate request body
const validateOperationMiddleware = (req, res, next) => {
    try {
        validateOperationData(req.body);
        next();
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Validation error',
            error: error.message
        });
    }
};

// Middleware to validate MongoDB ObjectId
const validateObjectId = (req, res, next) => {
    const { id } = req.params;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid operation ID format'
        });
    }
    
    next();
};

// Middleware to validate query parameters
const validateQueryParams = (req, res, next) => {
    const { type, priority, frequency } = req.params;
    
    if (type && !OPERATION_TYPES.includes(type.toLowerCase())) {
        return res.status(400).json({
            success: false,
            message: `Invalid operation type. Must be one of: ${OPERATION_TYPES.join(', ')}`
        });
    }
    
    if (priority && (isNaN(parseInt(priority)))) {
        return res.status(400).json({
            success: false,
            message: 'Priority must be a valid integer'
        });
    }
    
    if (frequency && (isNaN(parseInt(frequency)) || parseInt(frequency) < 1)) {
        return res.status(400).json({
            success: false,
            message: 'Frequency must be a positive integer'
        });
    }
    
    next();
};

module.exports = {
    validateOperationData,
    validateOperationMiddleware,
    validateObjectId,
    validateQueryParams
};