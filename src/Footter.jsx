const Footer = () => {
  return (
    <footer className="bg-[#223458] text-white py-16 px-10 md:px-32">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* LOGO & Description */}
        <div>
          <h2 className="text-4xl font-extrabold mb-4">LOGO</h2>
          <p className="text-lg mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
          </p>

          {/* Download Buttons */}
          <p className="font-bold mb-4 text-lg">Download</p>
          <div className="flex gap-4">
            {/* Play Store */}
            <button className="flex items-center gap-2 bg-white text-[#223258] font-bold px-4 py-2 rounded-lg shadow-lg hover:bg-gray-200 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                className="w-5 h-5"
                fill="#223258"
              >
                <path d="M325.3 234.3 104.7 26.8C99.2 22 93.1 19.6 87 19.6 73.5 19.6 64 31.1 64 47v418c0 15.9 9.5 27.4 23 27.4 6.1 0 12.2-2.4 17.7-7.2l220.6-207.5c4.9-4.6 7.7-10.7 7.7-18.7s-2.8-14.2-7.7-18.7zM372.4 203.6 426 154.1c12.2-11.4 18.5-24.8 18.5-39.8 0-31.9-25.2-56.7-57.3-56.7-13.7 0-27.3 5.6-39.6 16.7L288 126.3l84.4 77.3zM372.4 308.4 288 385.7l59.6 52.1c12.3 11.1 25.9 16.7 39.6 16.7 32.1 0 57.3-24.8 57.3-56.7 0-15-6.3-28.4-18.5-39.8l-53.6-49.6z" />
              </svg>
              Play Store
            </button>

            {/* App Store */}
            <button className="flex items-center gap-2 bg-white text-[#223258] font-bold px-4 py-2 rounded-lg shadow-lg hover:bg-gray-200 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
                className="w-5 h-5"
                fill="#223258"
              >
                <path d="M318.7 268.2c-.2-36.9 16.4-64.9 50-85.3-18.7-26.8-47.2-41.6-84.9-45.4-35.7-3.6-74.3 21.1-88.2 21.1-14.4 0-47.6-20.2-73.8-20.2C64.3 139.3 0 183.9 0 289.7c0 25.5 4.7 52.1 14 79.9 12.5 36.3 57.6 125.4 104.6 123.8 24.7-.9 42.2-17.4 73.8-17.4 31.1 0 47.5 17.4 73.8 17.4 47.3 0 88.5-82.5 100.2-118.6-63.2-29.4-47.7-107.2-47.7-106.6zM251.4 81.2c26.3-31.1 23.8-59 23.1-69.2-22.4 1.3-48.4 15.3-63.8 33.7-16.8 19.7-26.7 43.9-24.6 68.3 23.9 1.8 47.9-11.5 65.3-32.8z" />
              </svg>
              App Store
            </button>
          </div>
        </div>

        {/* About Company */}
        <div>
          <h3 className="font-bold text-xl mb-4">About Company</h3>
          <ul className="space-y-3 text-base">
            <li>How it Works</li>
            <li>Design</li>
            <li>Team</li>
            <li>Our Story</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="font-bold text-xl mb-4">Information</h3>
          <ul className="space-y-3 text-base">
            <li>Pricing</li>
            <li>FAQs</li>
            <li>Blog</li>
            <li>Community</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-bold text-xl mb-4">Support</h3>
          <ul className="space-y-3 text-base mb-6">
            <li>St 271 Sen Sok, Phnom Penh, 12102</li>
            <li>info@logo.com</li>
            <li>Help Center</li>
          </ul>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook">
              <svg className="w-6 h-6 hover:text-[#2C38FF]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.3 3h-1.9v7A10 10 0 0 0 22 12Z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg className="w-6 h-6 hover:text-[#2C38FF]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4 1s-2 .9-3.3 1.2a4.48 4.48 0 0 0-7.7 4.08A12.94 12.94 0 0 1 3 2.2a4.48 4.48 0 0 0 1.39 6 4.4 4.4 0 0 1-2-.55v.05A4.48 4.48 0 0 0 4.47 12a4.52 4.52 0 0 1-2 .08A4.48 4.48 0 0 0 6.3 15a9 9 0 0 1-5.58 1.93A9.94 9.94 0 0 1 0 16.9a12.8 12.8 0 0 0 6.92 2" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg className="w-6 h-6 hover:text-[#2C38FF]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.65 0 3 1.35 3 3v10c0 1.65-1.35 3-3 3H7c-1.65 0-3-1.35-3-3V7c0-1.65 1.35-3 3-3zm5 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.5-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg className="w-6 h-6 hover:text-[#2C38FF]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.84-3.03-1.85 0-2.13 1.44-2.13 2.93v5.67h-3.55V9h3.41v1.56h.05c.48-.9 1.65-1.84 3.39-1.84 3.63 0 4.3 2.39 4.3 5.5v6.23zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.78C.8 0 0 .8 0 1.78v20.44C0 23.2.8 24 1.78 24h20.44A1.78 1.78 0 0 0 24 22.22V1.78C24 .8 23.2 0 22.22 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-16 border-t border-gray-400 pt-6 flex flex-col md:flex-row justify-between items-center text-lg">
        <p>@ 2022 LOGO - All rights reserved</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Contact</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
