const {
  getAllSalons,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
  getTopSalons,
  getSalonsByCity
} = require("../models/salonModel");

const getSalons = async (req, res) => {
  try {
    const salons = await getAllSalons();

    res.status(200).json(salons);
  } catch (error) {
    console.error("Get salons error:", error);

    res.status(500).json({
      message: "Failed to fetch salons",
      error: error.message
    });
  }
};

const getSalon = async (req, res) => {
  try {
    const { id } = req.params;

    const salon = await getSalonById(id);

    if (!salon) {
      return res.status(404).json({
        message: "Salon not found"
      });
    }

    res.status(200).json(salon);
  } catch (error) {
    console.error("Get salon error:", error);

    res.status(500).json({
      message: "Failed to fetch salon",
      error: error.message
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

    if (!name || !city || !address || rating === undefined) {
      return res.status(400).json({
        message: "Name, city, address and rating are required"
      });
    }

    const numericRating = Number(rating);

    if (Number.isNaN(numericRating)) {
      return res.status(400).json({
        message: "Rating must be a number"
      });
    }

    if (numericRating < 0 || numericRating > 5) {
      return res.status(400).json({
        message: "Rating must be between 0 and 5"
      });
    }

    const salon = await createSalon({
      name: name.trim(),
      city: city.trim(),
      address: address.trim(),
      rating: numericRating
    });

    res.status(201).json({
      message: "Salon created successfully",
      salon
    });
  } catch (error) {
    console.error("Create salon error:", error);

    res.status(500).json({
      message: "Failed to create salon",
      error: error.message
    });
  }
};

const editSalon = async (req, res) => {
  try {
    const { id } = req.params;

    const existingSalon = await getSalonById(id);

    if (!existingSalon) {
      return res.status(404).json({
        message: "Salon not found"
      });
    }

    const {
      name,
      city,
      address,
      rating
    } = req.body;

    const updateData = {};

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Name cannot be empty"
        });
      }

      updateData.name = name.trim();
    }

    if (city !== undefined) {
      if (!city.trim()) {
        return res.status(400).json({
          message: "City cannot be empty"
        });
      }

      updateData.city = city.trim();
    }

    if (address !== undefined) {
      if (!address.trim()) {
        return res.status(400).json({
          message: "Address cannot be empty"
        });
      }

      updateData.address = address.trim();
    }

    if (rating !== undefined) {
      const numericRating = Number(rating);

      if (
        Number.isNaN(numericRating) ||
        numericRating < 0 ||
        numericRating > 5
      ) {
        return res.status(400).json({
          message: "Rating must be a number between 0 and 5"
        });
      }

      updateData.rating = numericRating;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    const salon = await updateSalon(id, updateData);

    res.status(200).json({
      message: "Salon updated successfully",
      salon
    });
  } catch (error) {
    console.error("Update salon error:", error);

    res.status(500).json({
      message: "Failed to update salon",
      error: error.message
    });
  }
};

const removeSalon = async (req, res) => {
  try {
    const { id } = req.params;

    const existingSalon = await getSalonById(id);

    if (!existingSalon) {
      return res.status(404).json({
        message: "Salon not found"
      });
    }

    await deleteSalon(id);

    res.status(200).json({
      message: "Salon deleted successfully"
    });
  } catch (error) {
    console.error("Delete salon error:", error);

    res.status(500).json({
      message: "Failed to delete salon",
      error: error.message
    });
  }
};

const topSalons = async (req, res) => {
  try {
    const salons = await getTopSalons();

    res.status(200).json({
      message: "Top 5 salons",
      salons
    });
  } catch (error) {
    console.error("Top salons error:", error);

    res.status(500).json({
      message: "Failed to fetch top salons",
      error: error.message
    });
  }
};

const salonsByCity = async (req, res) => {
  try {
    const { city } = req.params;

    if (!city || !city.trim()) {
      return res.status(400).json({
        message: "City is required"
      });
    }

    const salons = await getSalonsByCity(city.trim());

    res.status(200).json({
      city: city.trim(),
      salons
    });
  } catch (error) {
    console.error("City filter error:", error);

    res.status(500).json({
      message: "Failed to fetch salons by city",
      error: error.message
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