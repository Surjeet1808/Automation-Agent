const mongoose = require('mongoose');

// Operation Schema
const operationSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        enum: [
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
        ]
    },
    priority: {
        type: Number,
        required: true,
        default: 0
    },
    frequency: {
        type: Number,
        required: true,
        default: 1,
        min: [1, 'Frequency must be at least 1']
    },
    intValues: [{
        type: Number
    }],
    stringValues: [{
        type: String
    }],
    customCode: {
        type: String,
        default: ''
    },
    childOperations: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Operation'
    }],
    parentOperation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Operation',
        default: null
    }
}, {
    timestamps: true
});

// Create the Operation model
const Operation = mongoose.model('Operation', operationSchema);

module.exports = Operation;