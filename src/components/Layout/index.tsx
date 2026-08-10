import { Outlet } from "react-router-dom";
import Header from '../Header'


const Layout = () => {
    return (
        <div className="bg-slate-950 min-h-screen flex flex-col ">
            <Header />
            <main className="flex-1 flex flex-col ">
                <Outlet />
            </main>
        </div>
    )
}

export  default Layout