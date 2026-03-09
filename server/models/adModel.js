const db = require("../config/db");

const AdModel = {
  // Create new ad
  createAd: async (adData, imageUrl) => {
    const {
      user_id,
      category_id,
      title,
      description,
      price,
      location,
      contact_email,
      contact_phone,
      status,
    } = adData;

    const [result] = await db.query(
      `INSERT INTO ads 
      (user_id, category_id, title, description, price, location, contact_email, contact_phone, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        user_id,
        category_id,
        title,
        description,
        price,
        location,
        contact_email,
        contact_phone,
        status,
      ]
    );

    const ad_id = result.insertId;

    if (imageUrl) {
      await db.query(
        `INSERT INTO ad_images (ad_id, image_url, uploaded_at) VALUES (?, ?, NOW())`,
        [ad_id, imageUrl]
      );
    }

    return ad_id;
  },

  // Update ad (and optionally image)
  updateAd: async (id, adData, imageUrl) => {
    const {
      category_id,
      title,
      description,
      price,
      location,
      contact_email,
      contact_phone,
      status,
    } = adData;

    const [result] = await db.query(
      `UPDATE ads SET category_id=?, title=?, description=?, price=?, location=?, contact_email=?, contact_phone=?, status=?, updated_at=NOW() WHERE id=?`,
      [
        category_id,
        title,
        description,
        price,
        location,
        contact_email,
        contact_phone,
        status,
        id,
      ]
    );

    if (imageUrl) {
      // Remove previous image (optional: delete file from folder if needed)
      await db.query(`DELETE FROM ad_images WHERE ad_id=?`, [id]);

      // Add new image
      await db.query(
        `INSERT INTO ad_images (ad_id, image_url, uploaded_at) VALUES (?, ?, NOW())`,
        [id, imageUrl]
      );
    }

    return result.affectedRows;
  },

  // Delete ad + image
  deleteAd: async (id) => {
    await db.query("DELETE FROM ad_images WHERE ad_id=?", [id]);
    const [result] = await db.query("DELETE FROM ads WHERE id=?", [id]);
    return result.affectedRows;
  },

  // Get ads with filters
  getAllAds: async (filters) => {
    const {
      search_key,
      category,
      date_from,
      date_to,
      price_min,
      price_max,
      page = 1,
      limit = 10,
    } = filters;

    let query = `SELECT a.*, i.image_url FROM ads a
                 LEFT JOIN ad_images i ON a.id = i.ad_id
                 WHERE 1=1`;
    const params = [];

    if (search_key) {
      query += " AND a.title LIKE ?";
      params.push(`%${search_key}%`);
    }
    if (category) {
      query += " AND a.category_id = ?";
      params.push(category);
    }
    if (date_from && date_to) {
      query += " AND a.created_at BETWEEN ? AND ?";
      params.push(date_from, date_to);
    }
    if (price_min && price_max) {
      query += " AND a.price BETWEEN ? AND ?";
      params.push(price_min, price_max);
    }

    query += " ORDER BY a.id DESC LIMIT ? OFFSET ?";
    params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

    const [rows] = await db.query(query, params);
    return rows;
  },

  // Get ads by category
  getAdsByCategory: async (category_id) => {
    const [rows] = await db.query(
      `SELECT a.*, i.image_url FROM ads a
       LEFT JOIN ad_images i ON a.id = i.ad_id
       WHERE a.category_id = ? ORDER BY a.id DESC`,
      [category_id]
    );
    return rows;
  },

  // Get ads by user
  getAdsByUser: async (user_id) => {
    const [rows] = await db.query(
      `SELECT a.*, i.image_url FROM ads a
       LEFT JOIN ad_images i ON a.id = i.ad_id
       WHERE a.user_id = ? ORDER BY a.id DESC`,
      [user_id]
    );
    return rows;
  },
};

module.exports = AdModel;
