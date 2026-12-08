import { assets } from "../assets/assets";
const Navbar = ({ setToken }) => {
    return (
        <div className="flex items-center py-2 px-[4%] justify-between">
            <img className="w-[max(10%,80px)]" src={assets.logo} alt="" />
            <button
                onClick={() => setToken("")}
                className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition duration-150 hover:bg-gray-700 active:scale-95 active:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
                Logout
            </button>
        </div>
    );
};
export default Navbar;
