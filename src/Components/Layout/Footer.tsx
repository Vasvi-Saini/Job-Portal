import React from "react";
import Link from "next/link";
import {
  Facebook,
  Youtube,
  Instagram,
  Twitter,
  Briefcase,
  Phone,
  MapPin,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 w-full">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 ">
          {/* Logo and Contact Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Jobpilot</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start">
                <Phone className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400 mb-1">Call now:</p>
                  <p className="text-white font-medium">(319) 555-0115</p>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm leading-relaxed">
                    6391 Elgin St, Celina, Delaware 10299, New
                    <br />
                    York, United States of America
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Link Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Quick Link
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center"
                >
                  Contact
                  <span className="ml-2 text-xs">→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Candidate Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Candidate</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/browse-jobs"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link
                  href="/browse-employers"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Browse Employers
                </Link>
              </li>
              <li>
                <Link
                  href="/candidate-dashboard"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/saved-jobs"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Saved Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Employers Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Employers</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/post-job"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Post a Job
                </Link>
              </li>
              <li>
                <Link
                  href="/browse-candidates"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Browse Candidates
                </Link>
              </li>
              <li>
                <Link
                  href="/employers-dashboard"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Employers Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/applications"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Section - Additional Row */}
          <div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/faqs"
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    Faqs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-conditions"
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12  border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center  ">
          <p className="text-sm text-gray-400  sm:mb-0 pt-7 ">
            © 2021 Jobpilot - Job Portal. All rights Reserved
          </p>

          {/* Social Media Icons */}
          <div className="flex space-x-4 pt-5">
            <Link
              href="#"
              className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
            >
              <Facebook className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors duration-200"
            >
              <Youtube className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors duration-200"
            >
              <Instagram className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors duration-200"
            >
              <Twitter className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
