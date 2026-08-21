const serviceModel = require("../models/serviceModel");

const editService = async (req, res) => {
    try {
        const {
            serviceName,
            price,
            duration,
            isAvailable
        } = req.body;

        if (
            price !== undefined &&
            (isNaN(price) || price < 0)
        ) {
            return res.status(400).json({
                message: "Price must be a valid number"
            });
        }

        const service =
            await serviceModel.updateService(
                req.params.id,
                {
                    ...(serviceName !== undefined && {
                        serviceName: serviceName.trim()
                    }),
                    ...(price !== undefined && {
                        price
                    }),
                    ...(duration !== undefined && {
                        duration: duration.trim()
                    }),
                    ...(isAvailable !== undefined && {
                        isAvailable
                    })
                }
            );

        res.status(200).json({
            message: "Service updated successfully",
            service
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update service"
        });
    }
};

const removeService = async (req, res) => {
    try {
        const deleted =
            await serviceModel.deleteService(
                req.params.id
            );

        if (!deleted || deleted.length === 0) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete service"
        });
    }
};

const availableServices = async (req, res) => {
    try {
        const services =
            await serviceModel.getAvailableServices();

        res.status(200).json(services);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch available services"
        });
    }
};

module.exports = {
    editService,
    removeService,
    availableServices
};