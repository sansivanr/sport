import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Adnav from './adnav';

const AdminDashboard = ({userProfile , handleLogout}) => {
    const [bookings, setBookings] = useState([]);
    const [selectedBookingId, setSelectedBookingId] = useState(null);
    const [newTime, setNewTime] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/admin/bookings');
                setBookings(response.data);
            } catch (error) {
                console.error("Error fetching bookings:", error);
            }
        };
        fetchBookings();
    }, []);

    const handleCancelBooking = async (bookingId) => {
        try {
            await axios.delete(`http://localhost:3001/api/admin/bookings/cancel/${bookingId}`);
            setBookings((prev) => prev.filter((booking) => booking._id !== bookingId));
            alert("Booking canceled successfully.");
        } catch (error) {
            console.error("Error canceling booking:", error);
            alert("Error canceling booking.");
        }
    };

    const handleUpdateBooking = async (bookingId) => {
        if (!newTime) {
            alert("Please select a new time slot.");
            return;
        }
        try {
            await axios.put(`http://localhost:3001/api/admin/bookings/update/${bookingId}`, { newTime });
            
            // Update the bookings state to reflect the change
            setBookings((prev) => 
                prev.map((booking) => 
                    booking._id === bookingId ? { ...booking, slot: newTime } : booking
                )
            );

            alert("Booking updated successfully.");
            setNewTime(''); // Reset selected time
            setSelectedBookingId(null); // Close dropdown
        } catch (error) {
            console.error("Error updating booking:", error);
            alert("Error updating booking.");
        }
    };

    return (
        <>
        <Adnav userProfile={userProfile} handleLogout={handleLogout}/>
        <div className="min-h-screen bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700 flex items-center justify-center p-6">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl p-8 border-t-4 border-purple-500">
                <h1 className="text-3xl font-bold text-center text-purple-900 mb-8">Admin Dashboard</h1>
                <table className="w-full table-auto border-collapse text-left">
                    <thead>
                        <tr className="bg-purple-700 text-white">
                            <th className="py-4 px-6 font-semibold">User</th>
                            <th className="py-4 px-6 font-semibold">Booking Time</th>
                            <th className="py-4 px-6 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking._id} className="bg-white border-b hover:bg-gray-100">
                                <td className="py-4 px-6 text-gray-700">{booking.user.name}</td>
                                <td className="py-4 px-6 text-gray-700">
                                    {booking.date} - {booking.slot}
                                </td>
                                <td className="py-4 px-6 space-x-2">
                                    <button
                                        onClick={() => handleCancelBooking(booking._id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition-all duration-300 ease-in-out"
                                    >
                                        Cancel
                                    </button>
                                    {selectedBookingId === booking._id ? (
                                        <>
                                            <select
                                                value={newTime}
                                                onChange={(e) => setNewTime(e.target.value)}
                                                className="bg-gray-100 text-gray-700 p-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                                            >
                                                <option value="">Choose a slot...</option>
                                                <option value="8:00 AM - 10:00 AM">8:00 AM - 10:00 AM</option>
                                                <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                                                <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
                                                <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
                                                <option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM</option>
                                            </select>
                                            <button
                                                onClick={() => handleUpdateBooking(booking._id)}
                                                className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-all duration-300 ease-in-out"
                                            >
                                                Confirm Update
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => setSelectedBookingId(booking._id)}
                                            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-all duration-300 ease-in-out"
                                        >
                                            Update Timing
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </>
    );
    
};

export default AdminDashboard;
