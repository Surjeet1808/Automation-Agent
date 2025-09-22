const Operation = require('../models/Operation');
const { validateOperationData } = require('../middlewares/validation');

class OperationController {
    // Get all operations
    static async getAllOperations(req, res) {
        try {
            const operations = await Operation.find()
                .populate('childOperations')
                .populate('parentOperation')
                .sort({ priority: 1, createdAt: 1 });
            
            res.json({
                success: true,
                data: operations,
                count: operations.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching operations',
                error: error.message
            });
        }
    }

    // Get single operation by ID
    static async getOperationById(req, res) {
        try {
            const operation = await Operation.findById(req.params.id)
                .populate('childOperations')
                .populate('parentOperation');
            
            if (!operation) {
                return res.status(404).json({
                    success: false,
                    message: 'Operation not found'
                });
            }

            res.json({
                success: true,
                data: operation
            });
        } catch (error) {
            if (error.name === 'CastError') {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid operation ID format'
                });
            }
            res.status(500).json({
                success: false,
                message: 'Error fetching operation',
                error: error.message
            });
        }
    }

    // Create new operation
    static async createOperation(req, res) {
        try {
            // Validate the operation data
            validateOperationData(req.body);

            const operationData = {
                type: req.body.type.toLowerCase(),
                priority: req.body.priority || 0,
                frequency: req.body.frequency || 1,
                intValues: req.body.intValues || [],
                stringValues: req.body.stringValues || [],
                customCode: req.body.customCode || '',
                parentOperation: req.body.parentOperation || null
            };

            // Handle child operation logic for "object" type
            if (operationData.type === 'object' && operationData.intValues.length > 0) {
                const childOperationId = operationData.intValues[0];
                
                // Verify child operation exists
                const childOperation = await Operation.findById(childOperationId);
                if (!childOperation) {
                    return res.status(400).json({
                        success: false,
                        message: 'Child operation not found'
                    });
                }
                
                operationData.childOperations = [childOperationId];
                
                // Update child operation's parent reference
                await Operation.findByIdAndUpdate(childOperationId, {
                    parentOperation: null // Will be updated after operation creation
                });
            }

            const operation = new Operation(operationData);
            await operation.save();

            // Update child operation's parent reference if applicable
            if (operationData.type === 'object' && operationData.childOperations.length > 0) {
                await Operation.findByIdAndUpdate(operationData.childOperations[0], {
                    parentOperation: operation._id
                });
            }

            const populatedOperation = await Operation.findById(operation._id)
                .populate('childOperations')
                .populate('parentOperation');

            res.status(201).json({
                success: true,
                message: 'Operation created successfully',
                data: populatedOperation
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: 'Error creating operation',
                error: error.message
            });
        }
    }

    // Update operation
    static async updateOperation(req, res) {
        try {
            const operation = await Operation.findById(req.params.id);
            if (!operation) {
                return res.status(404).json({
                    success: false,
                    message: 'Operation not found'
                });
            }

            // Validate the updated operation data
            validateOperationData(req.body);

            const updateData = {
                type: req.body.type.toLowerCase(),
                priority: req.body.priority !== undefined ? req.body.priority : operation.priority,
                frequency: req.body.frequency !== undefined ? req.body.frequency : operation.frequency,
                intValues: req.body.intValues || operation.intValues,
                stringValues: req.body.stringValues || operation.stringValues,
                customCode: req.body.customCode !== undefined ? req.body.customCode : operation.customCode
            };

            // Handle child operation logic for "object" type
            if (updateData.type === 'object' && updateData.intValues.length > 0) {
                const childOperationId = updateData.intValues[0];
                
                // Verify child operation exists
                const childOperation = await Operation.findById(childOperationId);
                if (!childOperation) {
                    return res.status(400).json({
                        success: false,
                        message: 'Child operation not found'
                    });
                }

                // Remove old child relationships
                if (operation.childOperations.length > 0) {
                    await Operation.updateMany(
                        { _id: { $in: operation.childOperations } },
                        { parentOperation: null }
                    );
                }
                
                updateData.childOperations = [childOperationId];
                
                // Update new child operation's parent reference
                await Operation.findByIdAndUpdate(childOperationId, {
                    parentOperation: operation._id
                });
            }

            const updatedOperation = await Operation.findByIdAndUpdate(
                req.params.id,
                updateData,
                { new: true, runValidators: true }
            ).populate('childOperations').populate('parentOperation');

            res.json({
                success: true,
                message: 'Operation updated successfully',
                data: updatedOperation
            });
        } catch (error) {
            if (error.name === 'CastError') {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid operation ID format'
                });
            }
            res.status(400).json({
                success: false,
                message: 'Error updating operation',
                error: error.message
            });
        }
    }

    // Delete operation
    static async deleteOperation(req, res) {
        try {
            const operation = await Operation.findById(req.params.id);
            if (!operation) {
                return res.status(404).json({
                    success: false,
                    message: 'Operation not found'
                });
            }

            // Remove parent references from child operations
            if (operation.childOperations.length > 0) {
                await Operation.updateMany(
                    { _id: { $in: operation.childOperations } },
                    { parentOperation: null }
                );
            }

            // Remove this operation from parent's child operations array
            if (operation.parentOperation) {
                await Operation.findByIdAndUpdate(
                    operation.parentOperation,
                    { $pull: { childOperations: operation._id } }
                );
            }

            await Operation.findByIdAndDelete(req.params.id);

            res.json({
                success: true,
                message: 'Operation deleted successfully'
            });
        } catch (error) {
            if (error.name === 'CastError') {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid operation ID format'
                });
            }
            res.status(500).json({
                success: false,
                message: 'Error deleting operation',
                error: error.message
            });
        }
    }

    // Get operations by type
    static async getOperationsByType(req, res) {
        try {
            const operations = await Operation.find({ type: req.params.type.toLowerCase() })
                .populate('childOperations')
                .populate('parentOperation')
                .sort({ priority: 1, createdAt: 1 });

            res.json({
                success: true,
                data: operations,
                count: operations.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching operations by type',
                error: error.message
            });
        }
    }

    // Get operations by priority
    static async getOperationsByPriority(req, res) {
        try {
            const priority = parseInt(req.params.priority);
            const operations = await Operation.find({ priority: priority })
                .populate('childOperations')
                .populate('parentOperation')
                .sort({ createdAt: 1 });

            res.json({
                success: true,
                data: operations,
                count: operations.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching operations by priority',
                error: error.message
            });
        }
    }

    // Get operations by frequency
    static async getOperationsByFrequency(req, res) {
        try {
            const frequency = parseInt(req.params.frequency);
            if (isNaN(frequency) || frequency < 1) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid frequency value. Must be a positive integer.'
                });
            }

            const operations = await Operation.find({ frequency: frequency })
                .populate('childOperations')
                .populate('parentOperation')
                .sort({ priority: 1, createdAt: 1 });

            res.json({
                success: true,
                data: operations,
                count: operations.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching operations by frequency',
                error: error.message
            });
        }
    }
}

module.exports = OperationController;