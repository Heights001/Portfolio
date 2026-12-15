import SocialIcons from "./SocialIcons";

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Daniel Okoh Yeboah · Accra, Ghana
        </p>
        <SocialIcons linkClassName="text-gray-500 hover:text-gray-900" />
      </div>
    </footer>
  );
}

export default Footer;
