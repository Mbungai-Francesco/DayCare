import db from "../config/db.config.js";

// Create a new attendance record
export const createAttendance = async (req, res) => {
    try {
        const { baby_id, date, status, check_in_time, check_out_time, remarks } = req.body;

        if (!baby_id || !date || !status) {
            return res.status(400).json({ message: "baby_id, date and status are required" });
        }

        // // Check if baby exists
        // const babyCheckQuery = "SELECT * FROM babies WHERE id = ?";
        // const [babyExists] = await db.query(babyCheckQuery, [baby_id]);

        // if (babyExists.length === 0) {
        //   return res.status(404).json({ message: "Baby not found" });
        // }

        const query = `
            INSERT INTO attendance (baby_id, date, status, check_in_time, check_out_time, remarks)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(query, [
            baby_id,
            date,
            status,
            check_in_time || null,
            check_out_time || null,
            remarks || null
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Attendance not created" });
        }

        res.status(201).json({ message: "Attendance created successfully", attendanceId: result.insertId });
    } catch (error) {
        console.log("Error creating attendance:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get all attendance records
export const getAllAttendance = async (req, res) => {
    try {
        const query = "SELECT * FROM attendance";
        const [results] = await db.query(query);

        if (results.length === 0) {
            return res.status(404).json({ message: "No attendance records found" });
        }

        res.status(200).json(results);
    } catch (error) {
        console.log("Error fetching attendance:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get attendance by baby_id
export const getAttendanceByBaby = async (req, res) => {
    try {
        const { baby_id } = req.params;

        const query = "SELECT * FROM attendance WHERE baby_id = ?";
        const [results] = await db.query(query, [baby_id]);

        if (results.length === 0) {
            return res.status(404).json({ message: "No attendance found for this baby" });
        }

        res.status(200).json(results);
    } catch (error) {
        console.log("Error fetching attendance:", error);
        res.status(500).json({ message: error.message });
    }
};

// Update attendance
export const updateAttendance = async (req, res) => {
    try {
        const { id } = req.params;
        const { baby_id, date, status, check_in_time, check_out_time, remarks } = req.body;

        // Check if record exists
        const checkQuery = "SELECT * FROM attendance WHERE id = ?";
        const [existing] = await db.query(checkQuery, [id]);

        if (existing.length === 0) {
            return res.status(404).json({ message: "Attendance record not found" });
        }

        const current = existing[0];
        const updatedBabyId = baby_id || current.baby_id;
        const updatedDate = date || current.date;
        const updatedStatus = status || current.status;
        const updatedCheckIn = check_in_time !== undefined ? check_in_time : current.check_in_time;
        const updatedCheckOut = check_out_time !== undefined ? check_out_time : current.check_out_time;
        const updatedRemarks = remarks !== undefined ? remarks : current.remarks;

        const updateQuery = `
            UPDATE attendance 
            SET baby_id = ?, date = ?, status = ?, check_in_time = ?, check_out_time = ?, remarks = ?
            WHERE id = ?
        `;
        const [updateResult] = await db.query(updateQuery, [
            updatedBabyId,
            updatedDate,
            updatedStatus,
            updatedCheckIn,
            updatedCheckOut,
            updatedRemarks,
            id
        ]);

        if (updateResult.affectedRows === 0) {
            return res.status(404).json({ message: "Attendance not updated" });
        }

        res.status(200).json({ message: "Attendance updated successfully", attendanceId: id });
    } catch (error) {
        console.log("Error updating attendance:", error);
        res.status(500).json({ message: error.message });
    }
};

// Delete attendance
export const deleteAttendance = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if record exists
        const checkQuery = "SELECT * FROM attendance WHERE id = ?";
        const [existing] = await db.query(checkQuery, [id]);

        if (existing.length === 0) {
            return res.status(404).json({ message: "Attendance record not found" });
        }

        const deleteQuery = "DELETE FROM attendance WHERE id = ?";
        const [deleteResult] = await db.query(deleteQuery, [id]);

        if (deleteResult.affectedRows === 0) {
            return res.status(404).json({ message: "Attendance not deleted" });
        }

        res.status(200).json({ message: "Attendance deleted successfully", attendanceId: id });
    } catch (error) {
        console.log("Error deleting attendance:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get attendance by date
export const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.params;

    const query = "SELECT * FROM attendance WHERE date = ?";
    const [results] = await db.query(query, [date]);

    if (results.length === 0) {
      return res.status(404).json({ message: "No attendance found for this date" });
    }

    res.status(200).json(results);
  } catch (error) {
    console.log("Error fetching attendance by date:", error);
    res.status(500).json({ message: error.message });
  }
};