import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "public/logo.png";

const NavBar = () => {
    return (
        <div className="navbar bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 flex items-center h-16">
            <div className="flex-1">
                <Image
                    src = {logo}
                    width = {75}
                    height = {75}
                    alt = "Logo"
                    className = "pl-10"
                />
            </div>
            <div className="flex-none">

            </div>
        </div>
    );
};

export default NavBar;