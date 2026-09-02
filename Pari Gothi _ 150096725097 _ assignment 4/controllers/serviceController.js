const {
    getServicesBySalon,
    createService,
    getServiceById,
    updateService,
    deleteService,
    getAvailableServices
} = require('../models/serviceModel');

const { getSalonById } = require('../models/salonModel');


const getSalonServices = async (req, res) => {
    try {
        const { id } = req.params;

        const salon = await getSalonById(id);

        if (!salon) {
            return res.status(404).json({
                message: 'Salon not found'
            });
        }

        const services = await getServicesBySalon(id);

        return res.status(200).json(services);

    } catch (error) {
        console.error('Get services error:', error);

        return res.status(500).json({
            message: 'Failed to fetch services'
        });
    }
};


const addService = async (req, res) => {
    try {
        const salonId = req.params.id;

        let {
            serviceName,
            price,
            duration,
            isAvailable
        } = req.body;

        if (
            !serviceName ||
            price === undefined ||
            !duration
        ) {
            return res.status(400).json({
                message: 'serviceName, price and duration are required'
            });
        }

        const salon = await getSalonById(salonId);

        if (!salon) {
            return res.status(404).json({
                message: 'Salon not found'
            });
        }

        serviceName = serviceName.trim();
        duration = duration.trim();

        if (!serviceName || !duration) {
            return res.status(400).json({
                message: 'serviceName and duration cannot be empty'
            });
        }

        price = Number(price);

        if (Number.isNaN(price) || price < 0) {
            return res.status(400).json({
                message: 'Price must be a valid non-negative number'
            });
        }

        if (
            isAvailable !== undefined &&
            typeof isAvailable !== 'boolean'
        ) {
            return res.status(400).json({
                message: 'isAvailable must be a boolean'
            });
        }

        const service = await createService({
            salon_id: salonId,
            service_name: serviceName,
            price,
            duration,
            is_available:
                isAvailable !== undefined
                    ? isAvailable
                    : true
        });

        return res.status(201).json({
            message: 'Service created successfully',
            service
        });

    } catch (error) {
        console.error('Create service error:', error);

        return res.status(500).json({
            message: 'Failed to create service'
        });
    }
};


const editService = async (req, res) => {
    try {
        const { id } = req.params;

        let {
            serviceName,
            price,
            duration,
            isAvailable
        } = req.body;

        const existingService = await getServiceById(id);

        if (!existingService) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        const updateData = {};

        if (serviceName !== undefined) {
            serviceName = serviceName.trim();

            if (!serviceName) {
                return res.status(400).json({
                    message: 'serviceName cannot be empty'
                });
            }

            updateData.service_name = serviceName;
        }

        if (price !== undefined) {
            price = Number(price);

            if (Number.isNaN(price) || price < 0) {
                return res.status(400).json({
                    message: 'Price must be a valid non-negative number'
                });
            }

            updateData.price = price;
        }

        if (duration !== undefined) {
            duration = duration.trim();

            if (!duration) {
                return res.status(400).json({
                    message: 'Duration cannot be empty'
                });
            }

            updateData.duration = duration;
        }

        if (isAvailable !== undefined) {
            if (typeof isAvailable !== 'boolean') {
                return res.status(400).json({
                    message: 'isAvailable must be a boolean'
                });
            }

            updateData.is_available = isAvailable;
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: 'At least one field is required'
            });
        }

        const service = await updateService(id, updateData);

        return res.status(200).json({
            message: 'Service updated successfully',
            service
        });

    } catch (error) {
        console.error('Update service error:', error);

        return res.status(500).json({
            message: 'Failed to update service'
        });
    }
};


const removeService = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await deleteService(id);

        if (!service) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        return res.status(200).json({
            message: 'Service deleted successfully'
        });

    } catch (error) {
        console.error('Delete service error:', error);

        return res.status(500).json({
            message: 'Failed to delete service'
        });
    }
};


const availableServices = async (req, res) => {
    try {
        const services = await getAvailableServices();

        return res.status(200).json(services);

    } catch (error) {
        console.error('Available services error:', error);

        return res.status(500).json({
            message: 'Failed to fetch available services'
        });
    }
};


module.exports = {
    getSalonServices,
    addService,
    editService,
    removeService,
    availableServices
};