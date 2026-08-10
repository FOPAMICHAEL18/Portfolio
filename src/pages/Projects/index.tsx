const Projects = () => {

    interface projects {
        id:number,
        title:string,
        description:string,
        status:string,
        progress:number,
        tools:string[],
        startYear:number,
        startDate:Date,
        endDate:Date
    }
    const projectsList:projects[] = [
        {id:1, title:"Plateforme client/prestataire", description:"mise en place d'une plateforme de mise en relation entre client et prestataire", status:"Termine", progress:100, tools:["React", "Springboot", "MySQL"], startYear:2026, startDate:new Date("2026-05-15"), endDate:new Date("2026-07-28")},
        {id:2, title:"Portfolio", description:"realisation d'un portfolio personnel pour la presentation de ma personne et des mes competences", status:"Termine", progress:100, tools:["React", "tailwind"], startYear:2026, startDate:new Date("2026-08-8"), endDate:new Date("2026-08-12")},
        {id:3, title:"E-commerce", description:"developpement d'un site e-commerce pour la vente de produits", status:"En cours", progress:60, tools:["React", "Tailwind", "Node", "Express", "MongoDB"], startYear:2026, startDate:new Date("2026-09-1"), endDate:new Date("2026-12-31")},
        {id:4, title:"Plateforme pour modeliste", description:"developpement d'une plateforme pour la mise en contact et la reservation d'une modeliste", status:"Planifié", progress:10, tools:["React", "Tailwind", "Node", "Express", "MongoDB"], startYear:2026, startDate:new Date("2026-09-1"), endDate:new Date("2026-12-31")},
    ]
    const getStatusColor = (status:string) => {
        switch (status) {
            case "Termine":
                return "bg-green-500/20 text-green-500";
            case "En cours":
                return "bg-blue-500/20 text-blue-500";
            case "Planifié":
                return "bg-gray-400/20 text-gray-400";
            default:
                return "";
        }
    };

    return (
        <div className="page ">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 px-4  pt-12 uppercase min-w-32">My projects </h1>
            <p className="text-sm sm:text-xl text-white p-4">Discover all my projects</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 py-8">
                    {projectsList.map((project) => (
                        <div className=" rounded-lg p-6 border border-white/10 transition-all duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40 hover:cursor-pointer bg-slate-900 " key={project.id}>
                            <div className="flex justify-between items-start mb-4 gap-2 sm:gap-4">
                                <h3 className="text-sm sm:text-xl font-bold text-white">{project.title}</h3>
                                <span className={`px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(project.status)}`}>
                                    {project.status}
                                </span>
                            </div>
                            <p className="text-[#ccc] text-sm sm:text-base leading-relaxed mb-4">{project.description}</p>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex-1 h-2 bg-white/10 rounded overflow-hidden">
                                    <div
                                    className="h-full bg-linear-to-r from-emerald-400 to-teal-500 rounded transition-[width] duration-300 ease-in-out"
                                    style={{ width: `${project.progress}%` }}
                                    />
                                </div>
                                <span className="font-semibold text-emerald-500 min-w-11.25">{project.progress}%</span>
                            </div>
                            <div className="text-sm text-neutral-400">
                                <strong className="text-white font-semibold">Stack :</strong> {project.tools.join(', ')}
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    )
}


export default Projects