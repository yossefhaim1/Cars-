const express = require("express");

const router = express.Router();
const service = require("../services/cars.service");

// List all cars
router.get("/", async (req, res, next) => {
  try {
    const cars = await service.list(req.query);
    res.json(cars);
  } catch (e) {
    next(e);
  }
});

// CREATE new car
router.post("/", async (req, res , next) => {
  try {
    const created = await service.create(req.body);
    res.json(created);
  } catch (e) {
    next(e);
  }
});

// UPDATE car (PUT - replace entire object)
router.put("/:id", async (req, res, next) => {
  try {
    const updated = await service.update(Number(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: "Car not found" });
    }
    res.json(updated);
  } catch (e) {
    next(e);
  }
});

// DELETE car
router.delete("/:id", async (req, res ,next) => {
  try {
    const removed = await service.remove(Number(req.params.id));
    if (!removed) {
      return res.status(404).json({ error: "Car not found" });
    }
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
