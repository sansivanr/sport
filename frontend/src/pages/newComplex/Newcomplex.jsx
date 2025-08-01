import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Newcomplex({ userProfile , handleLogout}) {
  return (
    <>
      <Navbar userProfile={userProfile} handleLogout={handleLogout}/>
      <div className="bg-gradient-to-b from-blue-100 to-purple-100 min-h-screen">
        <div className="flex flex-wrap justify-center py-12 px-4">
          
          {/* Card 1: Badminton */}
          <div className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-xl transform transition hover:-translate-y-2 hover:shadow-2xl duration-300">
              <figure className="overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?q=80&w=1983&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Badminton"
                  className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                />
              </figure>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3">Badminton</h2>
                <p className="text-gray-700 mb-4">
                  Exciting and fast-paced indoor sport. Join us for a match!
                </p>
                <div className="flex justify-end">
                  <Link to="/slot-booking">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300">
                      Book to Play
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Table Tennis */}
          <div className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-xl transform transition hover:-translate-y-2 hover:shadow-2xl duration-300">
              <figure className="overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Table Tennis"
                  className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                />
              </figure>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3">Table Tennis</h2>
                <p className="text-gray-700 mb-4">
                Enjoy a thrilling game of table tennis <br /> with friends!
                </p>
                <div className="flex justify-end">
                  <Link to="/slot-booking">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300">
                      Book to Play
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Carrom */}
          <div className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div className="bg-white rounded-lg shadow-xl transform transition hover:-translate-y-2 hover:shadow-2xl duration-300">
              <figure className="overflow-hidden rounded-t-lg">
                <img
                  src="https://images.unsplash.com/photo-1652558973232-f1c4ca08528a?q=80&w=3174&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Carrom"
                  className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                />
              </figure>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3">Carrom</h2>
                <p className="text-gray-700 mb-4">
                  Relax with a classic game of <br />carrom!
                </p>
                <div className="flex justify-end">
                  <Link to="/slot-booking">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300">
                      Book to Play
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Newcomplex;
