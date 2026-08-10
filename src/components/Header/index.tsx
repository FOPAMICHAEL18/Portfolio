import { useState } from "react";
import { NavLink } from "react-router-dom"


const Header = () => {

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    }
    const closeMenu = () => {
        setIsOpen(false);
    }


    return (
        <header className="border-b-2 border-gray-800 bg-slate-950 flex py-6 px-4  lg:px-14 xl:px-44 2xl:px-60  sticky top-0 z-40 ">
            <div className="flex flex-1 justify-between">
                <div className="flex items-center gap-4">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute w-6 h-6 bg-emerald-500 rounded-full blur-md opacity-60 animate-pulse"></div>
                        <div className="relative w-4 h-4 bg-emerald-500 rounded-full shadow-inner"></div>
                    </div>
                    <span className="text-3xl font-bold tracking-wider text-emerald-100 ">
                        F.MICHAEL
                    </span>
                </div>
                <nav className="hidden lg:flex gap-10 text-lg font-semibold ">
                    <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Home</NavLink>
                    <NavLink to="/about" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >About</NavLink>
                    <NavLink to="/projects" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Projects</NavLink>
                    <NavLink to="/contact" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Contact</NavLink>
                </nav>
                <button
                onClick={toggleMenu}
                type="button"
                aria-label="Toggle Navigation"
                className={`lg:hidden p-2 text-gray-300 hover:text-emerald-400 focus:outline-none  rounded-lg transition duration-200 cursor-pointer ${isOpen ? "focus:ring-2 focus:ring-emerald-500/50" : ""}`}
                >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
            <div
                onClick={closeMenu}
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
                isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />
            <aside className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-slate-950 border-l border-gray-800 z-50 p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between pb-6 border-b border-gray-800 mb-8">
                        <span className="text-lg font-bold text-emerald-100 tracking-wider">Navigation</span>
                        <button
                        onClick={closeMenu}
                        type="button"
                        aria-label="Fermer le menu"
                        className="p-2 text-gray-400 hover:text-rose-400 focus:outline-none rounded-lg transition cursor-pointer"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <nav className="flex flex-col gap-3 font-semibold">
                        <NavLink to="/" onClick={closeMenu} className={({isActive}) => `px-4 py-3 rounded-xl transition-all  ${isActive ? "bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20" : "text-gray-300 hover:bg-white/5"}`} >Home</NavLink>
                        <NavLink to="/about" onClick={closeMenu} className={({isActive}) => `px-4 py-3 rounded-xl transition-all  ${isActive ? "bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20" : "text-gray-300 hover:bg-white/5 hover:text-white"}`} >About</NavLink>
                        <NavLink to="/projects" onClick={closeMenu} className={({isActive}) => `px-4 py-3 rounded-xl transition-all ${isActive ? "bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20" : "text-gray-300 hover:bg-white/5 hover:text-white"}`} >Projects</NavLink>
                        <NavLink to="/contact" onClick={closeMenu} className={({isActive}) => `px-4 py-3 rounded-xl transition-all ${isActive ? "bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20" : "text-gray-300 hover:bg-white/5 hover:text-white"}`} >Contact</NavLink>
                    </nav>
                </div>
            </aside>
        </header>
    )
}

export default Header