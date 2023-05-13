import React from "react";
import Link from "next/link";

const NavBar = () => {
    return (
        <div className="navbar bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 flex items-center h-16">
            <div className="flex-1">
                <label htmlFor = "difficulty" className = "pl-12">Select difficulty: </label>
                <select name = "difficulty" id = "difficulty" className = "text-black"> 
                    <option value = "normal">Normal</option>
                    <option value = "hard">Hard</option>
                </select>
            </div>
            <div className="flex-none">
                <p className = "pr-12">Points: </p>
            </div>
        </div>
    );
};

export default NavBar;