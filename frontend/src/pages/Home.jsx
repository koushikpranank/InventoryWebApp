import React from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, ClipboardDocumentListIcon, ChartBarIcon, UserGroupIcon } from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 text-white flex flex-col">
      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center flex-grow text-center px-6 py-20">
        <h1 className="text-5xl font-bold mb-6">
          Simplify Your Inventory Management
        </h1>
        <p className="text-lg text-blue-100 max-w-2xl mb-10">
          Stay in control of your stock, track items in real time, and make smart decisions with a powerful, easy-to-use dashboard.
        </p>
        <div className="flex space-x-4">
          <Link to="/dashboard">
            <button className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 flex items-center transition gap-2">
              Go to Dashboard
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </Link>
          <Link to="/register">
            <button className="bg-transparent border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-700 transition">
              Get Started
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white text-gray-800 py-16 px-8">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Why Choose Inventory Manager?
          </h2>
          <p className="text-gray-600">
            A modern inventory management solution built for small businesses and enterprise teams.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <ClipboardDocumentListIcon className="h-10 w-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Stock Tracking</h3>
            <p className="text-gray-600">
              Keep real-time track of your stock levels, categories, and reorder points all in one place.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <ChartBarIcon className="h-10 w-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Insightful Analytics</h3>
            <p className="text-gray-600">
              Visualize your inventory performance and sales trends to make informed business decisions.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
            <UserGroupIcon className="h-10 w-10 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Role-Based Access</h3>
            <p className="text-gray-600">
              Assign admin and user roles with different permissions for better control and security.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to Take Control of Your Inventory?
        </h2>
        <p className="text-blue-100 mb-8">
          Start managing your stock smarter — efficient, accurate, and effortless.
        </p>
        <Link to="/register">
          <button className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition flex items-center justify-center mx-auto gap-2">
            Get Started Now <ArrowRightIcon className="h-5 w-5" />
          </button>
        </Link>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Inventory Manager. All rights reserved.
      </footer>
    </div>
  );
}
