import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

function SlotBooking({ userProfile, handleLogout }) {
  const [selectedComplex, setSelectedComplex] = useState("");
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);

  const userName = userProfile.name || "";
  const userEmail = userProfile.email || "";

  const sportsOptions = {
    "Old Complex": ["Badminton", "Table Tennis"],
    "New Complex": ["Badminton", "Table Tennis", "Carrom"],
  };

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/users/bookings?email=${userEmail}`);
        if (response.data.booking) {
          setCurrentBooking(response.data.booking);
          setBookingConfirmed(true);
        }
      } catch (error) {
        console.error("Error fetching current booking:", error);
      }
    };

    fetchBooking();
  }, [userEmail]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (selectedComplex && selectedSport && selectedDate && selectedSlot) {
      try {
        const response = await axios.post("http://localhost:3001/api/users/book", {
          complex: selectedComplex,
          sport: selectedSport,
          date: selectedDate,
          slot: selectedSlot,
          email: userEmail,
        });

        if (response.status === 201) {
          setBookingConfirmed(true);
          setCurrentBooking({
            complex: selectedComplex,
            sport: selectedSport,
            date: selectedDate,
            slot: selectedSlot,
          });
          alert("Booking confirmed!");
        }
      } catch (error) {
        console.error("Error booking the slot:", error);
        alert("Error booking the slot. Please try again.");
      }
    } else {
      alert("Please fill in all the fields!");
    }
  };

  const handleCancelBooking = async () => {
    try {
      const response = await axios.delete(`http://localhost:3001/api/users/bookings/cancel?email=${userEmail}`);
      if (response.status === 200) {
        setBookingConfirmed(false);
        setCurrentBooking(null);
        alert("Booking canceled successfully.");
      }
    } catch (error) {
      console.error("Error canceling the booking:", error);
      alert("Error canceling the booking. Please try again.");
    }
  };

  return (
    <>
      <div>
        <Navbar userProfile={userProfile} handleLogout={handleLogout} />
      </div>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-purple-800 to-purple-700">
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-10 m-6 border-t-4 border-purple-500">
          <h1 className="text-3xl font-bold text-center text-purple-900 mb-8">
            {bookingConfirmed ? "Your Booking" : "Book Your Slot"}
          </h1>

          {bookingConfirmed && currentBooking ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-green-600">Booking Confirmed!</h2>
              <p className="mt-6 text-lg text-gray-700">
                Thank you, <span className="font-medium">{userName}</span>! You have booked{" "}
                <span className="font-medium">{currentBooking.sport}</span> at{" "}
                <span className="font-medium">{currentBooking.complex}</span> on{" "}
                <span className="font-medium">{currentBooking.date}</span> from{" "}
                <span className="font-medium">{currentBooking.slot}</span>.
              </p>
              <button
                onClick={handleCancelBooking}
                className="w-full bg-red-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:bg-red-700 transition-all duration-300 ease-in-out mt-6"
              >
                Cancel Booking
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleBooking}>
              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Your Name:</label>
                <input
                  type="text"
                  className="p-4 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={userName}
                  readOnly
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Your Email:</label>
                <input
                  type="email"
                  className="p-4 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={userEmail}
                  readOnly
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Select Complex:</label>
                <select
                  className="p-4 h-12 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={selectedComplex}
                  onChange={(e) => setSelectedComplex(e.target.value)}
                  required
                >
                  <option value="">Choose a complex...</option>
                  <option value="Old Complex">Old Complex</option>
                  <option value="New Complex">New Complex</option>
                </select>
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Select Sport:</label>
                <select
                  className="p-4 h-12 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={selectedSport}
                  onChange={(e) => setSelectedSport(e.target.value)}
                  required
                >
                  <option value="">Choose a sport...</option>
                  {sportsOptions[selectedComplex]?.map((sport) => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Date:</label>
                <input
                  type="text"
                  className="p-4 h-12 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={selectedDate}
                  disabled // Prevent editing
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-lg font-medium text-purple-800">Select Time Slot:</label>
                <select
                  className="p-4 h-12 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all duration-300 ease-in-out w-full"
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  required
                >
                  <option value="">Choose a slot...</option>
                  <option value="8:00 AM - 10:00 AM">8:00 AM - 10:00 AM</option>
                  <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                  <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
                  <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
                  <option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:bg-purple-800 transition-all duration-300 ease-in-out"
              >
                Book Slot
              </button>
            </form>
          )}
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}

export default SlotBooking;
