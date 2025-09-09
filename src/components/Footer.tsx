
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white mt-10">
            <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Customer Service */}
                <div>
                    <ul className="space-y-2 text-gray-200 text-sm">
                        <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-blue-600 transition">
                            <FaFacebookF />
                        </a>
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-blue-400 transition">
                            <FaTwitter />
                        </a>
                        <a href="#" className="p-2 bg-gray-700 rounded-full hover:bg-pink-500 transition">
                            <FaInstagram />
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t bg-slate-800 mt-8 py-4 text-center text-white text-sm">
                &copy; {new Date().getFullYear()} ShopingNow. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
