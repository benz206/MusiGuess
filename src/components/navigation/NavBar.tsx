import React from "react";
import Link from "next/link";

const NavBar = () => {
    return (
        <div className="navbar bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 flex items-center h-16">
            <div className="flex-1">
                <label htmlFor = "difficulty">Select difficulty: </label>
                <select name = "difficulty" id = "difficulty"> 
                    <option value = "normal" style = {{color: "black"}}>Normal</option>
                    <option value = "hard" style = {{color: "black"}}>Hard</option>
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