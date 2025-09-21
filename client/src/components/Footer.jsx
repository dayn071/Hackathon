import { Link } from "react-router-dom";
import { assets, footerLinks } from "../assets/assets";

const Footer = () => {

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-24 bg-primary/10">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
                <div>
                    <Link to="/" onClick={() => setOpen(false)}>
                                    <h1 className="text-4xl md:text-6xl font-extrabold text-primary tracking-wide text-center md:text-left">
                      DonateHub</h1>
                                </Link>
                    <p className="max-w-[410px] mt-6">Your generosity brings hope to communities worldwide. With trust built through thousands of donors, we make giving easy, transparent, and truly impactful for every supporter.</p>
                </div>
                <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
                    {footerLinks.map((section, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section.title}</h3>
                            <ul className="text-sm space-y-1">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <Link  href={link.url} className="hover:underline transition">{link.text}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
                Copyright {new Date().getFullYear()} © <Link to='/'>DonationHub.</Link> All Right Reserved.
            </p>
        </div>
    );
};
export default Footer;