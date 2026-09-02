const {
    getAllSalons,
    getSalonById,
    createSalon,
    updateSalon,
    deleteSalon,
    getTopSalons,
    getSalonsByCity
} = require('../models/salonModel');


const getSalons = async (req, res) => {
    try {
        const salons = await getAllSalons();

        return res.status(200).json(salons);

    } catch (error) {
        console.error('Get salons error:', error);

        return res.status(500).json({
            message: 'Failed to fetch salons'
        });
    }
};


const getSalon = async (req, res) => {
    try {
        const { id } = req.params;

        const salon = await getSalonById(id);

        if (!salon) {
            return res.status(404).json({
                message: 'Salon not found'
            });
        }

        return res.status(200).json(salon);

    } catch (error) {
        console.error('Get salon error:', error);

        return res.status(500).json({
            message: 'Failed to fetch salon'
        });
    }
};


const addSalon = async (req, res) => {
    try {
        let { name, city, address, rating } = req.body;

        if (!name || !city || !address || rating === undefined) {
            return res.status(400).json({
                message: 'Name, city, address and rating are required'
            });
        }

        name = name.trim();
        city = city.trim();
        address = address.trim();

        if (!name || !city || !address) {
            return res.status(400).json({
                message: 'Name, city and address cannot be empty'
            });
        }

        rating = Number(rating);

        if (
            Number.isNaN(rating) ||
            rating < 0 ||
            rating > 5
        ) {
            return res.status(400).json({
                message: 'Rating must be a number between 0 and 5'
            });
        }

        const salon = await createSalon({
            name,
            city,
            address,
            rating
        });

        return res.status(201).json({
            message: 'Salon created successfully',
            salon
        });

    } catch (error) {
        console.error('Create salon error:', error);

        return res.status(500).json({
            message: 'Failed to create salon'
        });
    }
};


const editSalon = async (req, res) => {
    try {
        const { id } = req.params;

        let { name, city, address, rating } = req.body;

        const existingSalon = await getSalonById(id);

        if (!existingSalon) {
            return res.status(404).json({
                message: 'Salon not found'
            });
        }

        const updateData = {};

        if (name !== undefined) {
            name = name.trim();

            if (!name) {
                return res.status(400).json({
                    message: 'Name cannot be empty'
                });
            }

            updateData.name = name;
        }

        if (city !== undefined) {
            city = city.trim();

            if (!city) {
                return res.status(400).json({
                    message: 'City cannot be empty'
                });
            }

            updateData.city = city;
        }

        if (address !== undefined) {
            address = address.trim();

            if (!address) {
                return res.status(400).json({
                    message: 'Address cannot be empty'
                });
            }

            updateData.address = address;
        }

        if (rating !== undefined) {
            rating = Number(rating);

            if (
                Number.isNaN(rating) ||
                rating < 0 ||
                rating > 5
            ) {
                return res.status(400).json({
                    message: 'Rating must be a number between 0 and 5'
                });
            }

            updateData.rating = rating;
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: 'At least one field is required'
            });
        }

        const salon = await updateSalon(id, updateData);

        return res.status(200).json({
            message: 'Salon updated successfully',
            salon
        });

    } catch (error) {
        console.error('Update salon error:', error);

        return res.status(500).json({
            message: 'Failed to update salon'
        });
    }
};


const removeSalon = async (req, res) => {
    try {
        const { id } = req.params;

        const salon = await deleteSalon(id);

        if (!salon) {
            return res.status(404).json({
                message: 'Salon not found'
            });
        }

        return res.status(200).json({
            message: 'Salon deleted successfully'
        });

    } catch (error) {
        console.error('Delete salon error:', error);

        return res.status(500).json({
            message: 'Failed to delete salon'
        });
    }
};


const topSalons = async (req, res) => {
    try {
        const salons = await getTopSalons();

        return res.status(200).json(salons);

    } catch (error) {
        console.error('Top salons error:', error);

        return res.status(500).json({
            message: 'Failed to fetch top salons'
        });
    }
};


const salonsByCity = async (req, res) => {
    try {
        const city = req.params.city.trim();

        if (!city) {
            return res.status(400).json({
                message: 'City is required'
            });
        }

        const salons = await getSalonsByCity(city);

        return res.status(200).json(salons);

    } catch (error) {
        console.error('City filter error:', error);

        return res.status(500).json({
            message: 'Failed to fetch salons by city'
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
    salonsByCity
};