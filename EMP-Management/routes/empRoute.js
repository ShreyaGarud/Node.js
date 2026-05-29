const express = require("express");

const empController = require("../controller/empController");

const router = express.Router();

// Get All Employees
router.get("/getAllEmp", empController.getAllEmp);

router.post("/createEmp", empController.createEmp);

router.delete("/deleteEmp", empController.deleteEmp);

router.patch("/updateEmp", empController.updateEmp);

router.patch("/departmentWise", empController.departmentWise);

router.patch("/joiningMonth", empController.joiningMonth);

router.patch("/currentMonth", empController.currentMonth);

// Search employee by name
router.get("/searchEmp", empController.searchEmp);

// Search employees by city
router.get("/search/city", empController.city);

// Sort employees by joining date
router.get("/sort/joiningdate", empController.joiningDate);

// Sort employees by name (A-Z)
router.get("/sort/name", empController.name);

// Get total employee count
router.get("/count", empController.count);







module.exports = router;