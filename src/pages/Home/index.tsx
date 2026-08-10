import { NavLink } from "react-router-dom"

const Home = () => {
    return (
        <div className="page items-center  justify-center p-8">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 mb-4 p-4 text-center">FULLSTACK DEVELOPPER</h1>
            <p className="text-4xl font-extrabold max-w-6xl  text-center mb-4 min-w-80 sm:min-w-96">
                <span className="text-white">I design robust software,</span>
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 text-center">{" "}both where the connection is stable and where it is not.</span>
            </p>
            <p className="text-slate-400 text-lg mb-16 text-center max-w-5xl min-w-96 ">
                Full-stack developper trained in software engineering. I've learned to build for challenging conditions-and il results
                in code that holds up, wherever i work. Today i'm looking for an international team, remote or on site
            </p>
            <div className="flex  gap-3 sm:gap-4 flex-row mb-12">
                <NavLink to="./projects" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 py-4 rounded-xl shadow-lg transition-all transform hover:scale-105 text-md w-44 text-center">View my projects</NavLink>
                <NavLink to="./contact" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold  px-4 py-4 rounded-xl shadow-lg transition-all transform hover:scale-105 text-md text-center w-44">Contact me</NavLink>
            </div>
        </div>
    )
}


export default Home