const express = require("express");
const router = express.Router();

const supabase = require("../config/supabase");


// =====================================================
//                     SALONS
// =====================================================


// GET ALL SALONS
router.get("/salons", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("salons")
            .select("*");

        if (error) {
            return res.status(500).json({
                message: "Error fetching salons",
                error: error.message
            });
        }

        res.status(200).json({
            salons: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// GET SALON BY ID
router.get("/salons/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("salons")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error fetching salon",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Salon not found",
                requestedId: id
            });
        }

        res.status(200).json({
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// CREATE SALON
router.post("/salons", async (req, res) => {
    try {
        const {
            name,
            city,
            address,
            rating
        } = req.body;

        const { data, error } = await supabase
            .from("salons")
            .insert([
                {
                    name: name,
                    city: city,
                    address: address,
                    rating: rating
                }
            ])
            .select()
            .single();

        if (error) {
            return res.status(500).json({
                message: "Error creating salon",
                error: error.message
            });
        }

        res.status(201).json({
            message: "Salon created successfully",
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// UPDATE SALON
router.put("/salons/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            city,
            address,
            rating
        } = req.body;

        const { data, error } = await supabase
            .from("salons")
            .update({
                name: name,
                city: city,
                address: address,
                rating: rating
            })
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error updating salon",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Salon not found",
                requestedId: id
            });
        }

        res.status(200).json({
            message: "Salon updated successfully",
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// DELETE SALON
router.delete("/salons/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("salons")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error deleting salon",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Salon not found",
                requestedId: id
            });
        }

        res.status(200).json({
            message: "Salon deleted successfully",
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// =====================================================
//                    SERVICES
// =====================================================


// GET ALL SERVICES
router.get("/services", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("services")
            .select("*");

        if (error) {
            return res.status(500).json({
                message: "Error fetching services",
                error: error.message
            });
        }

        res.status(200).json({
            services: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// GET SERVICE BY ID
router.get("/services/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("services")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error fetching service",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Service not found",
                requestedId: id
            });
        }

        res.status(200).json({
            service: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// CREATE SERVICE
router.post("/services", async (req, res) => {
    try {
        const {
            salonId,
            serviceName,
            price,
            duration,
            isAvailable
        } = req.body;

        const { data, error } = await supabase
            .from("services")
            .insert([
                {
                    salonId: salonId,
                    serviceName: serviceName,
                    price: price,
                    duration: duration,
                    isAvailable: isAvailable !== undefined
                        ? isAvailable
                        : true
                }
            ])
            .select()
            .single();

        if (error) {
            return res.status(500).json({
                message: "Error creating service",
                error: error.message
            });
        }

        res.status(201).json({
            message: "Service created successfully",
            service: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// UPDATE SERVICE
router.put("/services/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            salonId,
            serviceName,
            price,
            duration,
            isAvailable
        } = req.body;

        const { data, error } = await supabase
            .from("services")
            .update({
                salonId: salonId,
                serviceName: serviceName,
                price: price,
                duration: duration,
                isAvailable: isAvailable
            })
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error updating service",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Service not found",
                requestedId: id
            });
        }

        res.status(200).json({
            message: "Service updated successfully",
            service: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// DELETE SERVICE
router.delete("/services/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("services")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error deleting service",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Service not found",
                requestedId: id
            });
        }

        res.status(200).json({
            message: "Service deleted successfully",
            service: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// =====================================================
//                    EXPORT ROUTER
// =====================================================

module.exports = router;