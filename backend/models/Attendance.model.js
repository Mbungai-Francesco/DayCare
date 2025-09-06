import db from "../config/db.config.js";

//Creating attendance table
const attendance_table = `CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    baby_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('pending','present','absent','late','left_early') NOT NULL,
    check_in_time TIME,
    check_out_time TIME,
    staff_id INT,
    remarks TEXT,
    FOREIGN KEY (baby_id) REFERENCES child(id),
    FOREIGN KEY (staff_id) REFERENCES baby_sitters(id),
    UNIQUE(baby_id, date)
)`;

export const createAttendanceTable = async () => {
	try {
		await db.query(attendance_table);
		console.log("Attendance table created");
	} catch (err) {
		console.log(`Error in creating attendance table: ${err}`);
	}
};

export default createAttendanceTable;
