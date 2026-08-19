import { FaLinkedin, FaFacebook } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";
import { profile } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-cream mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-script text-3xl text-sun">{profile.displayName}</p>
          <p className="text-navy-300 text-sm mt-1">{profile.role}</p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-navy-100">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-sun transition-colors">
            <HiMail /> {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="flex items-center gap-2 hover:text-sun transition-colors">
            <HiPhone /> {profile.phone}
          </a>
        </div>

        <div className="flex gap-4 text-xl">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-sun transition-colors" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href={profile.zalo} target="_blank" rel="noreferrer" className="hover:text-sun transition-colors" aria-label="Zalo">
            <FaFacebook />
          </a>
        </div>
      </div>
      <div className="border-t border-navy-700 text-center text-xs text-navy-300 py-4">
        © {new Date().getFullYear()} {profile.name} — Built with ownership.
      </div>
    </footer>
  );
}
