import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white w-full pt-12 pb-6 px-4 md:px-0">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between gap-10">
        {/* Logo and Columns */}
        <div className="flex flex-col md:flex-row w-full gap-10">
          {/* Logo */}
          <div className="mb-6 md:mb-0 md:mr-12 shrink-0">
            <span className="text-4xl font-extrabold font-sans">zomato</span>
          </div>
          {/* Links */}
          <div className="flex flex-wrap gap-10">
            <div>
              <h3 className="font-semibold mb-2">Eternal</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="#">Zomato</a></li>
                <li><a href="#">Blinkit</a></li>
                <li><a href="#">District</a></li>
                <li><a href="#">Hyperpure</a></li>
                <li><a href="#">Feeding India</a></li>
                <li><a href="#">Investor Relations</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">For Restaurants</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="#">Partner With Us</a></li>
                <li><a href="#">Apps For You</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">For Delivery Partners</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="#">Partner With Us</a></li>
                <li><a href="#">Apps For You</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Learn More</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="#">Privacy</a></li>
                <li><a href="#">Security</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Help & Support</a></li>
                <li><a href="#">Report a Fraud</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
          </div>
        </div>
        {/* Social & App Links */}
        <div className="flex flex-col items-start gap-4 min-w-[180px]">
          <h3 className="font-semibold mb-2">Social Links</h3>
          <div className="flex gap-3 mb-2">
            {/* Social SVGs */}
            <a href="#" aria-label="LinkedIn">
              <svg className="w-6 h-6 fill-white hover:fill-gray-400" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.867-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.844-1.563 3.042 0 3.604 2.003 3.604 4.604v5.592z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg className="w-6 h-6 fill-white hover:fill-gray-400" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.012-4.947.07-1.276.058-2.687.334-3.678 1.325-.991.991-1.267 2.402-1.325 3.678-.058 1.28-.07 1.688-.07 4.947s.012 3.667.07 4.947c.058 1.276.334 2.687 1.325 3.678.991.991 2.402 1.267 3.678 1.325 1.28.058 1.688.07 4.947.07s3.667-.012 4.947-.07c1.276-.058 2.687-.334 3.678-1.325.991-.991 1.267-2.402 1.325-3.678.058-1.28.07-1.688.07-4.947s-.012-3.667-.07-4.947c-.058-1.276-.334-2.687-1.325-3.678-.991-.991-2.402-1.267-3.678-1.325-1.28-.058-1.688-.07-4.947-.07zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg className="w-6 h-6 fill-white hover:fill-gray-400" viewBox="0 0 24 24"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.112c-1.863-.502-9.386-.502-9.386-.502s-7.523 0-9.386.502a2.994 2.994 0 0 0-2.112 2.112c-.502 1.863-.502 5.754-.502 5.754s0 3.891.502 5.754a2.994 2.994 0 0 0 2.112 2.112c1.863.502 9.386.502 9.386.502s7.523 0 9.386-.502a2.994 2.994 0 0 0 2.112-2.112c.502-1.863.502-5.754.502-5.754s0-3.891-.502-5.754zm-13.498 9.314v-6l6 3-6 3z"/></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg className="w-6 h-6 fill-white hover:fill-gray-400" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .733.592 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.672c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12v9.294h6.116c.729 0 1.321-.591 1.321-1.324v-21.35c0-.733-.592-1.325-1.325-1.325z"/></svg>
            </a>
            <a href="#" aria-label="X">
              <svg className="w-6 h-6 fill-white hover:fill-gray-400" viewBox="0 0 24 24"><path d="M17.53 2.47a1.75 1.75 0 0 1 2.47 2.47l-5.06 5.06 5.06 5.06a1.75 1.75 0 1 1-2.47 2.47l-5.06-5.06-5.06 5.06a1.75 1.75 0 1 1-2.47-2.47l5.06-5.06-5.06-5.06A1.75 1.75 0 1 1 7.47 2.47l5.06 5.06 5.06-5.06z"/></svg>
            </a>
          </div>
          {/* App Store Badges */}
          <a  href="#" className="">
            <img
              src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png"
              alt="App Store"
              className="h-10 w-full"
            />
          </a>
          <a className="" href="#">
            <img
              src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png"
              alt="Google Play"
              className="h-10 w-full"
            />
          </a>
        </div>
      </div>
      {/* Divider */}
      <div className="border-t border-gray-800 my-6 max-w-6xl mx-auto" />
      {/* Copyright */}
      <div className="max-w-6xl mx-auto text-xs text-gray-400 text-center">
        By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners<br />
        2008-2025 © Zomato™ Ltd. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;