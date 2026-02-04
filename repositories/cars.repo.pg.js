const pool = require("../db/pool");

// GET all (עם אופציות פשוטות)
async function list({ limit = 100, offset = 0 } = {}) {
  const sql = `
    SELECT id, car_name, efficiency, fast_charge, price, range, top_speed, acceleration
    FROM public.ev_cars
    ORDER BY id
    LIMIT $1 OFFSET $2
  `;
  const { rows } = await pool.query(sql, [limit, offset]);
  return rows;
}

async function create({car_name, efficiency = null, fast_charge = null, price = null, range = null, top_speed = null, acceleration = null,}) {
  const { rows } = await pool.query(
    `INSERT INTO public.ev_cars
      (car_name, efficiency, fast_charge, price, range, top_speed, acceleration)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, car_name, efficiency, fast_charge, price, range, top_speed, acceleration`,
    [car_name, efficiency, fast_charge, price, range, top_speed, acceleration]
  );
  return rows[0];
}

async function update(id, patch) {
  // עדכון "חכם" - רק שדות שנשלחו
  const allowed = ["car_name", "efficiency", "fast_charge", "price", "range", "top_speed", "acceleration"];
  const keys = Object.keys(patch).filter((k) => allowed.includes(k));

  if (keys.length === 0) return null;
  const sets = keys.map((k, i) => `${k} = $${i + 2}`);
  const values = keys.map((k) => patch[k]);
  const sql = `
    UPDATE public.ev_cars
    SET ${sets.join(", ")}
    WHERE id = $1
    RETURNING id, car_name, efficiency, fast_charge, price, range, top_speed, acceleration
  `;

  const { rows } = await pool.query(sql, [id, ...values]);
  return rows[0] || null;
}

async function remove(id) {
  const { rowCount } = await pool.query(`DELETE FROM public.ev_cars WHERE id = $1`, [id]);
  return rowCount > 0;
}

module.exports = { list, create, update, remove };
