import SocialIcons from "./SocialIcons";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-white">Daniel Okoh Yeboah</h3>
          <p className="text-sm text-gray-400 mt-1">
            Full-Stack &amp; AI Application Engineer · Accra, Ghana
          </p>
        </div>

        <SocialIcons linkClassName="hover:text-green-400" />
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Daniel Okoh Yeboah. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
