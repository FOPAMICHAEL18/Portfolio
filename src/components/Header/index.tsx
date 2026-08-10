import { NavLink } from "react-router-dom"


const Header = () => {
    return (
        <header className="border-b-2 border-gray-800 flex py-7 px-56 ">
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
                <nav className="flex gap-10 text-lg font-semibold ">
                    <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Home</NavLink>
                    <NavLink to="/about" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >About</NavLink>
                    <NavLink to="/projects" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Projects</NavLink>
                    <NavLink to="/contact" className={({isActive}) => `nav-link ${isActive ? "nav-link-active" : ""}`} >Contact</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header