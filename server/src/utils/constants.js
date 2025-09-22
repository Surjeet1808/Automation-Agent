// Operation types based on your C# switch statement
const OPERATION_TYPES = [
    'mouse_left_click',
    'mouse_right_click',
    'set_mouse_position',
    'scroll_vertical',
    'scroll_horizontal',
    'key_press',
    'key_release',
    'type_text',
    'wait',
    'object',
    'run_custom_code'
];

// HTTP Status codes
const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500
};

// Default values
const DEFAULTS = {
    PRIORITY: 0,
    FREQUENCY: 1,
    PORT: 3000
};

// Validation messages
const VALIDATION_MESSAGES = {
    INVALID_OPERATION_TYPE: `Invalid operation type. Must be one of: ${OPERATION_TYPES.join(', ')}`,
    INVALID_ID_FORMAT: 'Invalid operation ID format',
    OPERATION_NOT_FOUND: 'Operation not found',
    CHILD_OPERATION_NOT_FOUND: 'Child operation not found',
    FREQUENCY_INVALID: 'Frequency must be a positive integer greater than 0',
    PRIORITY_INVALID: 'Priority must be an integer',
    VALIDATION_ERROR: 'Validation error',
    INTERNAL_ERROR: 'Internal server error'
};

// Operation type requirements
const OPERATION_REQUIREMENTS = {
    'mouse_left_click': {
        intValues: { min: 2, description: 'x, y coordinates' }
    },
    'mouse_right_click': {
        intValues: { min: 2, description: 'x, y coordinates' }
    },
    'set_mouse_position': {
        intValues: { min: 2, description: 'x, y coordinates' }
    },
    'scroll_vertical': {
        intValues: { min: 3, description: 'x, y, delta values' }
    },
    'scroll_horizontal': {
        intValues: { min: 3, description: 'x, y, delta values' }
    },
    'key_press': {
        intValues: { min: 1, description: 'key code' }
    },
    'key_release': {
        intValues: { min: 1, description: 'key code' }
    },
    'wait': {
        intValues: { min: 1, description: 'delay in milliseconds' }
    },
    'type_text': {
        stringValues: { min: 1, description: 'text to type' }
    },
    'run_custom_code': {
        customCode: { required: true, description: 'custom code to execute' }
    },
    'object': {
        description: 'container for child operations'
    }
};

// Success messages
const SUCCESS_MESSAGES = {
    OPERATION_CREATED: 'Operation created successfully',
    OPERATION_UPDATED: 'Operation updated successfully',
    OPERATION_DELETED: 'Operation deleted successfully',
    OPERATIONS_FETCHED: 'Operations fetched successfully'
};

module.exports = {
    OPERATION_TYPES,
    HTTP_STATUS,
    DEFAULTS,
    VALIDATION_MESSAGES,
    OPERATION_REQUIREMENTS,
    SUCCESS_MESSAGES
};