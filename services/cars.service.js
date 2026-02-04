const repo = require("../repositories/cars.repo.pg");

// List all cars
async function list(query = {}) {
  const limit = Number(query.limit) || 100;
  const offset = Number(query.offset) || 0;

  return repo.list({ limit, offset });
}

// Create a new car
async function create(data) {
  const {car_name, efficiency, fast_charge, price, range, top_speed, acceleration} = data;

  // car_name חובה
  if (!car_name || typeof car_name !== "string") {
    throw new Error("car_name is required");
  }
  const patch = { car_name };

  if ("efficiency" in data) {
    const num = Number(efficiency);
    if (Number.isNaN(num)) throw new Error("efficiency must be a number");
    patch.efficiency = num;
  }

  if ("fast_charge" in data) {
    const num = Number(fast_charge);
    if (Number.isNaN(num)) throw new Error("fast_charge must be a number");
    patch.fast_charge = num;
  }

  if ("price" in data) {
    const num = Number(price);
    if (Number.isNaN(num)) throw new Error("price must be a number");
    patch.price = num;
  }

  if ("range" in data) {
    const num = Number(range);
    if (Number.isNaN(num)) throw new Error("range must be a number");
    patch.range = num;
  }

  if ("top_speed" in data) {
    const num = Number(top_speed);
    if (Number.isNaN(num)) throw new Error("top_speed must be a number");
    patch.top_speed = num;
  }

  if ("acceleration" in data) {
    const num = Number(acceleration);
    if (Number.isNaN(num)) throw new Error("acceleration must be a number");
    patch.acceleration = num;
  }

  return repo.create(patch);
}

// Update the car
async function update(id, data) {
  const patch = {};

  if ("car_name" in data) {
    if (!data.car_name || typeof data.car_name !== "string") {
      throw new Error("car_name invalid");
    }
    patch.car_name = data.car_name;
  }

  if ("efficiency" in data) {
    const num = Number(data.efficiency);
    if (Number.isNaN(num)) throw new Error("efficiency invalid");
    patch.efficiency = num;
  }

  if ("fast_charge" in data) {
    const num = Number(data.fast_charge);
    if (Number.isNaN(num)) throw new Error("fast_charge invalid");
    patch.fast_charge = num;
  }

  if ("price" in data) {
    const num = Number(data.price);
    if (Number.isNaN(num)) throw new Error("price invalid");
    patch.price = num;
  }

  if ("range" in data) {
    const num = Number(data.range);
    if (Number.isNaN(num)) throw new Error("range invalid");
    patch.range = num;
  }

  if ("top_speed" in data) {
    const num = Number(data.top_speed);
    if (Number.isNaN(num)) throw new Error("top_speed invalid");
    patch.top_speed = num;
  }

  if ("acceleration" in data) {
    const num = Number(data.acceleration);
    if (Number.isNaN(num)) throw new Error("acceleration invalid");
    patch.acceleration = num;
  }

  if (Object.keys(patch).length === 0) {
    throw new Error("no fields to update");
  }

  return repo.update(id, patch);
}

// Remove a car
async function remove(id) {
  return repo.remove(id);
}

module.exports = { list, create, update, remove };
