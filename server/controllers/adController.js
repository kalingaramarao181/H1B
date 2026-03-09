const AdModel = require("../models/adModel");

const adController = {
  // Create Ad with image
  createAd: async (req, res) => {
    try {
      const adData = req.body;
      const imageUrl = req.file ? `/uploads/${req.body.folder || "icons"}/${req.file.filename}` : null;

      const ad_id = await AdModel.createAd(adData, imageUrl);

      res.status(201).json({
        success: true,
        message: "Ad created successfully",
        ad_id,
      });
    } catch (error) {
      console.error("Error creating ad:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },

  // Update Ad with image (replace old one)
  updateAd: async (req, res) => {
    try {
      const { id } = req.params;
      const adData = req.body;
      const imageUrl = req.file ? `/uploads/${req.body.folder || "icons"}/${req.file.filename}` : null;

      const affected = await AdModel.updateAd(id, adData, imageUrl);

      if (!affected) {
        return res.status(404).json({ success: false, message: "Ad not found" });
      }

      res.status(200).json({ success: true, message: "Ad updated successfully" });
    } catch (error) {
      console.error("Error updating ad:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },

  // Delete Ad
  deleteAd: async (req, res) => {
    try {
      const { id } = req.params;
      const affected = await AdModel.deleteAd(id);

      if (!affected) {
        return res.status(404).json({ success: false, message: "Ad not found" });
      }

      res.status(200).json({ success: true, message: "Ad deleted successfully" });
    } catch (error) {
      console.error("Error deleting ad:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },

  // Get all with filters
  getAllAds: async (req, res) => {
    try {
      const ads = await AdModel.getAllAds(req.query);
      res.status(200).json({ success: true, count: ads.length, data: ads });
    } catch (error) {
      console.error("Error fetching ads:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },

  // Get by category
  getAdsByCategory: async (req, res) => {
    try {
      const { category_id } = req.params;
      const ads = await AdModel.getAdsByCategory(category_id);
      res.status(200).json({ success: true, category_id, count: ads.length, data: ads });
    } catch (error) {
      console.error("Error fetching ads by category:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },

  // Get by user
  getAdsByUser: async (req, res) => {
    try {
      const { user_id } = req.params;
      const ads = await AdModel.getAdsByUser(user_id);
      res.status(200).json({ success: true, user_id, count: ads.length, data: ads });
    } catch (error) {
      console.error("Error fetching ads by user:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },
};

module.exports = adController;
