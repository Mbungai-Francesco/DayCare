import { useEffect, useState } from "react";
import { getAllAttendance, updateAttendance } from "../../api/attendance.api";
import axios from "axios";

const Attendances = (
  { setIsLoggedIn, setUserRole, formatDate, navigate }
) => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [kids, setKids] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedChild, setSelectedChild] = useState('');
  const [formData, setFormData] = useState({
    check_in_time: '',
    check_out_time: '',
    status: '',
    remarks: ''
  });

  const fetchData = async () => {
    try {
      const result = await getAllAttendance();
      setData(result);
      setFilteredData(result);
      fetchKids();
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  const fetchKids = async () => {
    try {
      const config = { withCredentials: true };
      const response = await axios.get(
        "http://localhost:3337/api/operations/children",
        config
      );
      setKids(response.data.children);
      console.log("Children fetched:", response.data.children);
    } catch (error) {
      console.error("Error fetching children data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterData();
  }, [selectedDate, selectedChild, data]);

  const filterData = () => {
    let filtered = data;

    if (selectedDate) {
      filtered = filtered.filter(attendance => { 
        // console.log("Filtering by date:", attendance.date.split("T")[0]);
        const selectedDateObj = new Date(selectedDate);
        selectedDateObj.setDate(selectedDateObj.getDate() - 1);
        return attendance.date.split("T")[0] === selectedDateObj.toISOString().split("T")[0];
      });
    }

    if (selectedChild) {
      filtered = filtered.filter(attendance => attendance.baby_id === parseInt(selectedChild));
    }

    setFilteredData(filtered);
  };

  const childName = (childId) => {
    const child = kids.find((kid) => kid.id === childId);
    return child ? child.full_name : "Unknown";
  };

  const handleRowClick = (attendance) => {
    setSelectedAttendance(attendance);
    setFormData({
      check_in_time: attendance.check_in_time || '',
      check_out_time: attendance.check_out_time || '',
      status: attendance.status || '',
      remarks: attendance.remarks || ''
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Updating attendance:", selectedAttendance.id, formData);
      await updateAttendance(selectedAttendance.id, formData);
      fetchData()
      setShowModal(false);
    } catch (error) {
      console.error("Error updating attendance:", error);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAttendance(null);
  };

  const getUniqueDates = () => {
    const dates = data.map(attendance => attendance.date);
    return [...new Set(dates)].sort();
  };

  return (
    <div className="p-2">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Attendance</h2>
        <button
          onClick={fetchData}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Reload
        </button>
      </div>
      
      /* Filter Dropdowns */
        <div className="mb-4 flex gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Filter by Date</label>
            <input
          type="date"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value)
            console.log("Selected date:", e.target.value);
          }}
          className="p-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Filter by Child</label>
            <select
          value={selectedChild}
          onChange={(e) => setSelectedChild(e.target.value)}
          className="p-2 border border-gray-300 rounded"
            >
          <option value="">All Children</option>
          {kids.map(kid => (
            <option key={kid.id} value={kid.id}>
              {kid.full_name}
            </option>
          ))}
            </select>
          </div>
        </div>

        <table className="w-full border border-gray-200 rounded-lg overflow-hidden shadow">
          <thead className="bg-gray-100">
            <tr>
          <th className="p-3 text-left">Child Name</th>
          <th className="p-3 text-left">Date</th>
          <th className="p-3 text-left">Check in</th>
          <th className="p-3 text-left">Check out</th>
          <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row) => (
          <tr 
            key={row.id} 
            className="hover:bg-gray-50 cursor-pointer"
            onClick={() => handleRowClick(row)}
          >
            <td className="p-3">{childName(row.baby_id)}</td>
            <td className="p-3">{formatDate(row.date)}</td>
            <td className="p-3">{row.check_in_time}</td>
            <td className="p-3">{row.check_out_time}</td>
            <td className="p-3">{row.status}</td>
          </tr>
            ))}
          </tbody>
        </table>

        {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-lg bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">
              Edit Attendance - {selectedAttendance && childName(selectedAttendance.baby_id)}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Check In Time</label>
                <input
                  type="time"
                  name="check_in_time"
                  value={formData.check_in_time}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Check Out Time</label>
                <input
                  type="time"
                  name="check_out_time"
                  value={formData.check_out_time}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="">Select Status</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="pending">Pending</option>
                  <option value="left_early">Left Early</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Remarks</label>
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  rows="3"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Attendances