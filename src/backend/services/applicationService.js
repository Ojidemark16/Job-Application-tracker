const db = require("../config/db");

// Get all applications
exports.getAllApplications = async () => {
  const [rows] = await db.query("SELECT * FROM applications ORDER BY created_at DESC");
  return rows;
};

// Create application
exports.createApplication = async (data) => {
  const { company, role, applied_date, job_link, notes } = data;

  const [result] = await db.query(
    `INSERT INTO applications (company, role, applied_date, job_link, notes)
     VALUES (?, ?, ?, ?, ?)`,
    [company, role, applied_date, job_link, notes]
  );

  // Insert initial status history
  await db.query(
    `INSERT INTO status_history (application_id, status)
     VALUES (?, 'Applied')`,
    [result.insertId]
  );

  return result.insertId;
};

// Update application
exports.updateApplication = async (id, data) => {
  const { company, role, job_link, notes } = data;

  await db.query(
    `UPDATE applications 
     SET company=?, role=?, job_link=?, notes=? 
     WHERE id=?`,
    [company, role, job_link, notes, id]
  );
};

// Delete application
exports.deleteApplication = async (id) => {
  await db.query("DELETE FROM applications WHERE id=?", [id]);
};

// Update status
exports.updateStatus = async (id, status) => {
  // Update main table
  await db.query(
    `UPDATE applications SET status=? WHERE id=?`,
    [status, id]
  );

  // Insert into history
  await db.query(
    `INSERT INTO status_history (application_id, status)
     VALUES (?, ?)`,
    [id, status]
  );
};

// Get analytics
exports.getAnalytics = async () => {
  const [rows] = await db.query("SELECT status FROM applications");

  const total = rows.length;
  const interviews = rows.filter(r => r.status === "Interview").length;
  const offers = rows.filter(r => r.status === "Offer").length;

  return {
    total,
    interviewRate: total ? (interviews / total) * 100 : 0,
    offerRate: total ? (offers / total) * 100 : 0,
  };
};

// filter applications with search and status
exports.getAllApplications = async (filters) => {
  let query = "SELECT * FROM applications WHERE 1=1";
  const params = [];

  if (filters.search) {
    query += " AND (company LIKE ? OR role LIKE ?)";
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  if (filters.status) {
    query += " AND status = ?";
    params.push(filters.status);
  }

  query += " ORDER BY created_at DESC";

  const [rows] = await db.query(query, params);
  return rows;
};

  //pagination support
// exports.getApplications = async (search, status, page = 1, limit = 5) => {
//   const offset = (page - 1) * limit;

//   let query = "SELECT * FROM applications WHERE 1=1";
//   const params = [];

//   if (search) {
//     query += " AND (company LIKE ? OR role LIKE ?)";
//     params.push(`%${search}%`, `%${search}%`);
//   }

//   if (status) {
//     query += " AND status = ?";
//     params.push(status);
//   }

//   query += " LIMIT ? OFFSET ?";
//   params.push(Number(limit), Number(offset));

//   const [rows] = await db.query(query, params);

//   return rows;
// };

exports.getApplications = async (search, status, page = 1, limit = 5) => {
  const offset = (page - 1) * limit;

  let baseQuery = "FROM applications WHERE 1=1";
  const params = [];

  if (search) {
    baseQuery += " AND (company LIKE ? OR role LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  if (status) {
    baseQuery += " AND status = ?";
    params.push(status);
  }

  // Get total count for pagination
  const [countResult] = await db.query(
    `SELECT COUNT(*) as total ${baseQuery}`,
    params
  );

  const total = countResult[0].total;

  // Get paginated results
  const [rows] = await db.query(
    `SELECT * ${baseQuery} LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );

  return {
    data: rows,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};