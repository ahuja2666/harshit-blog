import Link from 'next/link';
import { FaSearch, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="border-b border-gray-700 bg-[#282c33] sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-[#C778DD]">
                    DevBlog
                </Link>

                <nav className="hidden md:flex space-x-6 items-center">
                    <Link href="/" className="hover:text-[#61DAFB] transition-colors">Home</Link>
                    <Link href="/search" className="hover:text-[#61DAFB] transition-colors">Search</Link>
                    <Link href="/admin" className="hover:text-[#61DAFB] transition-colors">Admin</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Link href="/search" className="text-gray-400 hover:text-[#61DAFB]">
                        <FaSearch />
                    </Link>
                    <div className="hidden md:flex space-x-3 border-l border-gray-600 pl-4">
                        <a href="#" className="text-gray-400 hover:text-[#61DAFB]"><FaGithub /></a>
                        <a href="#" className="text-gray-400 hover:text-[#61DAFB]"><FaTwitter /></a>
                        <a href="#" className="text-gray-400 hover:text-[#61DAFB]"><FaLinkedin /></a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
