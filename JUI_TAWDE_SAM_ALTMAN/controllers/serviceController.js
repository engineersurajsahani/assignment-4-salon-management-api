const {
  getServicesBySalon,
  createService,
  getServiceById,
  updateService,
  deleteService,
  getAvailableServices
} = require("../models/serviceModel");

const getSalonServices = async (req, res) => {
  try {
    const { id } = req.params;

    const services = await getServicesBySalon(id);

    res.status(200).json({
      salonId: id,
      services
    });
  } catch (error) {
    console.error("Get services error:", error);

    res.status(500).json({
      message: "Failed to fetch services",
      error: error.message
    });
  }
};

const addService = async (req, res) => {
  try {
    const { id } = req.params;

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
        message:
          "serviceName, price, duration and isAvailable are required"
      });
    }

    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        message: "Price must be a valid positive number"
      });
    }

    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({
        message: "isAvailable must be true or false"
      });
    }

    const service = await createService({
      salonId: id,
      serviceName: serviceName.trim(),
      price: numericPrice,
      duration: duration.trim(),
      isAvailable
    });

    res.status(201).json({
      message: "Service created successfully",
      service
    });
  } catch (error) {
    console.error("Create service error:", error);

    if (error.code === "23503") {
      return res.status(404).json({
        message: "Salon not found"
      });
    }

    res.status(500).json({
      message: "Failed to create service",
      error: error.message
    });
  }
};

const editService = async (req, res) => {
  try {
    const { id } = req.params;

    const existingService = await getServiceById(id);

    if (!existingService) {
      return res.status(404).json({
        message: "Service not found"
      });
    }

    const {
      serviceName,
      price,
      duration,
      isAvailable
    } = req.body;

    const updateData = {};

    if (serviceName !== undefined) {
      if (!serviceName.trim()) {
        return res.status(400).json({
          message: "Service name cannot be empty"
        });
      }

      updateData.serviceName = serviceName.trim();
    }

    if (price !== undefined) {
      const numericPrice = Number(price);

      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          message: "Price must be a valid positive number"
        });
      }

      updateData.price = numericPrice;
    }

    if (duration !== undefined) {
      if (!duration.trim()) {
        return res.status(400).json({
          message: "Duration cannot be empty"
        });
      }

      updateData.duration = duration.trim();
    }

    if (isAvailable !== undefined) {
      if (typeof isAvailable !== "boolean") {
        return res.status(400).json({
          message: "isAvailable must be true or false"
        });
      }

      updateData.isAvailable = isAvailable;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    const service = await updateService(id, updateData);

    res.status(200).json({
      message: "Service updated successfully",
      service
    });
  } catch (error) {
    console.error("Update service error:", error);

    res.status(500).json({
      message: "Failed to update service",
      error: error.message
    });
  }
};

const removeService = async (req, res) => {
  try {
    const { id } = req.params;

    const existingService = await getServiceById(id);

    if (!existingService) {
      return res.status(404).json({
        message: "Service not found"
      });
    }

    await deleteService(id);

    res.status(200).json({
      message: "Service deleted successfully"
    });
  } catch (error) {
    console.error("Delete service error:", error);

    res.status(500).json({
      message: "Failed to delete service",
      error: error.message
    });
  }
};

const availableServices = async (req, res) => {
  try {
    const services = await getAvailableServices();

    res.status(200).json({
      count: services.length,
      services
    });
  } catch (error) {
    console.error("Available services error:", error);

    res.status(500).json({
      message: "Failed to fetch available services",
      error: error.message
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