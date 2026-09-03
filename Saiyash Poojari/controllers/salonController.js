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
    const { data, error } = await getAllSalons();

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const getSalon = async (req, res) => {
  try {
    const { data, error } = await getSalonById(req.params.id);

    if (error || !data) {
      return res.status(404).json({
        success: false,
        message: "Salon not found"
      });
    }

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const addSalon = async (req, res) => {
  try {

    console.log("SALON BODY:", req.body);

    const { name, city, address, rating } = req.body;

    if (!name || !city || !address || rating === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, city, address and rating are required"
      });
    }

    const { data, error } = await createSalon({
      name: name.trim(),
      city: city.trim(),
      address: address.trim(),
      rating
    });

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(201).json({
      success: true,
      message: "Salon created successfully",
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const editSalon = async (req, res) => {
  try {
    const { name, city, address, rating } = req.body;

    if (
      name === undefined &&
      city === undefined &&
      address === undefined &&
      rating === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required"
      });
    }

    const updateData = {};

    if (name !== undefined) {
      updateData.name = name.trim();
    }

    if (city !== undefined) {
      updateData.city = city.trim();
    }

    if (address !== undefined) {
      updateData.address = address.trim();
    }

    if (rating !== undefined) {
      updateData.rating = rating;
    }

    const { data, error } = await updateSalon(
      req.params.id,
      updateData
    );

    if (error || !data) {
      return res.status(404).json({
        success: false,
        message: "Salon not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Salon updated successfully",
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const removeSalon = async (req, res) => {
  try {
    const { error } = await deleteSalon(req.params.id);

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      message: "Salon deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const getTopRatedSalons = async (req, res) => {
  try {
    const { data, error } = await getTopSalons();

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const getSalonsByCityController = async (req, res) => {
  try {
    const city = req.params.city.trim();

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required"
      });
    }

    const { data, error } = await getSalonsByCity(city);

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = {
  getSalons,
  getSalon,
  addSalon,
  editSalon,
  removeSalon,
  getTopRatedSalons,
  getSalonsByCityController
};