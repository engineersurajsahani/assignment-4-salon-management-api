const salonModel = require("../models/salonModel");
const serviceModel = require("../models/serviceModel");

const getSalons = async (req, res) => {
    try {
        const salons = await salonModel.getAllSalons();

        res.status(200).json(salons);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch salons"
        });
    }
};

const getSalon = async (req, res) => {
    try {
        const salon = await salonModel.getSalonById(
            req.params.id
        );

        if (!salon) {
            return res.status(404).json({
                message: "Salon not found"
            });
        }

        res.status(200).json(salon);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch salon"
        });
    }
};

const addSalon = async (req, res) => {
    try {
        const {
            name,
            city,
            address,
            rating
        } = req.body;

        if (!name || !city || !address) {
            return res.status(400).json({
                message: "Name, city and address are required"
            });
        }

        if (
            rating !== undefined &&
            (isNaN(rating) || rating < 0 || rating > 5)
        ) {
            return res.status(400).json({
                message: "Rating must be between 0 and 5"
            });
        }

        const salon = await salonModel.createSalon({
            name: name.trim(),
            city: city.trim(),
            address: address.trim(),
            rating: rating ?? 0
        });

        res.status(201).json({
            message: "Salon created successfully",
            salon
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create salon"
        });
    }
};

const editSalon = async (req, res) => {
    try {
        const {
            name,
            city,
            address,
            rating
        } = req.body;

        if (
            rating !== undefined &&
            (isNaN(rating) || rating < 0 || rating > 5)
        ) {
            return res.status(400).json({
                message: "Rating must be between 0 and 5"
            });
        }

        const salon = await salonModel.updateSalon(
            req.params.id,
            {
                ...(name !== undefined && {
                    name: name.trim()
                }),
                ...(city !== undefined && {
                    city: city.trim()
                }),
                ...(address !== undefined && {
                    address: address.trim()
                }),
                ...(rating !== undefined && {
                    rating
                })
            }
        );

        res.status(200).json({
            message: "Salon updated successfully",
            salon
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update salon"
        });
    }
};

const removeSalon = async (req, res) => {
    try {
        const deleted = await salonModel.deleteSalon(
            req.params.id
        );

        if (!deleted || deleted.length === 0) {
            return res.status(404).json({
                message: "Salon not found"
            });
        }

        res.status(200).json({
            message: "Salon deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete salon"
        });
    }
};

const topSalons = async (req, res) => {
    try {
        const salons = await salonModel.getTopSalons();

        res.status(200).json(salons);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch top salons"
        });
    }
};

const salonsByCity = async (req, res) => {
    try {
        const salons = await salonModel.getSalonsByCity(
            req.params.city
        );

        res.status(200).json(salons);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch salons by city"
        });
    }
};

const getSalonServices = async (req, res) => {
    try {
        const services =
            await serviceModel.getServicesBySalon(
                req.params.id
            );

        res.status(200).json(services);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch services"
        });
    }
};

const addSalonService = async (req, res) => {
    try {
        const {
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
                message:
                    "serviceName, price and duration are required"
            });
        }

        if (isNaN(price) || price < 0) {
            return res.status(400).json({
                message: "Price must be a valid number"
            });
        }

        const service =
            await serviceModel.createService({
                salonId: req.params.id,
                serviceName: serviceName.trim(),
                price,
                duration: duration.trim(),
                isAvailable:
                    isAvailable ?? true
            });

        res.status(201).json({
            message: "Service created successfully",
            service
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create service"
        });
    }
};

module.exports = {
    getSalons,
    getSalon,
    addSalon,
    editSalon,
    removeSalon,
    topSalons,
    salonsByCity,
    getSalonServices,
    addSalonService
};