import React from "react";
import Link from "next/link";

const NavBar = () => {
    return (
        <div className="navbar bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 flex items-center h-16">
            <div className="flex-1">
                <label htmlFor = "difficulty" className = "pl-10">Select difficulty: </label>
                <select name = "difficulty" id = "difficulty" className = "text-black"> 
                    <option value = "normal">Normal</option>
                    <option value = "hard">Hard</option>
                </select>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1 flex justify-end">
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default NavBar;