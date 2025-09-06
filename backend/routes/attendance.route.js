import express from "express";
import {
  createAttendance,
  getAllAttendance,
  getAttendanceByBaby,
  updateAttendance,
  deleteAttendance,
  getAttendanceByDate
} from "../controllers/Attendance.controller.js";
import { protectRoute } from "../middleware/protectRoutes.js";

const attendanceRouter = express.Router();

// Create attendance record
// attendanceRouter.post("/", protectRoute, createAttendance);
attendanceRouter.post("/", createAttendance);

// Get all attendance records
attendanceRouter.get("/", getAllAttendance);

// Get attendance by baby_id
attendanceRouter.get("/baby_id/:baby_id", getAttendanceByBaby);

// Update attendance by attendance_id
attendanceRouter.put("/:id", updateAttendance);

// Delete attendance by attendance_id
attendanceRouter.delete("/:id", deleteAttendance);

// Get attendance by date
attendanceRouter.get("/date/:date", getAttendanceByDate);

export default attendanceRouter;
