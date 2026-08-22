const {
  getServicesBySalon,
  createService,
  updateService,
  deleteService,
  getAvailableServices
} = require("../models/serviceModel");

const getSalonServices = async (req, res) => {
  try {
    const { data, error } = await getServicesBySalon(req.params.id);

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

const addService = async (req, res) => {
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
      !duration ||
      isAvailable === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "serviceName, price, duration and isAvailable are required"
      });
    }

    const { data, error } = await createService({
      salonId: req.params.id,
      serviceName: serviceName.trim(),
      price,
      duration: duration.trim(),
      isAvailable
    });

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const editService = async (req, res) => {
  try {
    const {
      serviceName,
      price,
      duration,
      isAvailable
    } = req.body;

    if (
      serviceName === undefined &&
      price === undefined &&
      duration === undefined &&
      isAvailable === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required"
      });
    }

    const updateData = {};

    if (serviceName !== undefined) {
      updateData.serviceName = serviceName.trim();
    }

    if (price !== undefined) {
      updateData.price = price;
    }

    if (duration !== undefined) {
      updateData.duration = duration.trim();
    }

    if (isAvailable !== undefined) {
      updateData.isAvailable = isAvailable;
    }

    const { data, error } = await updateService(
      req.params.id,
      updateData
    );

    if (error || !data) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const removeService = async (req, res) => {
  try {
    const { error } = await deleteService(req.params.id);

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAvailable = async (req, res) => {
  try {
    const { data, error } = await getAvailableServices();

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
  getSalonServices,
  addService,
  editService,
  removeService,
  getAvailable
};