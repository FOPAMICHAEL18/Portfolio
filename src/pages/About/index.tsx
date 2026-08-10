const About = () => {

    interface skills {
        id:number,
        title:string,
        els:string
    }
    const skillsList:skills[] = [
        {id:1, title:"Front-end", els:"React, Nuxt, Tailwind, Typescript"},
        {id:2, title:"Back-end", els:"Node, Express, Laravel"},
        {id:3, title:"Data", els:"Firebase, PostgreSQL, MySQL, MongoDB"},
        {id:4, title:"Tools", els:"Git, GitHub, Figma"}
    ]

    return (
        <div className="page gap-12 items-center  justify-center p-8 ">
            <div className="flex flex-col items-center min-w-32">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 mb-4 p-4 text-center uppercase">ABOUT ME</h1>
                <p className="text-lg text-slate-400 leading-relaxed max-w-6xl text-center">
                    As a passionate software engineer focused on building reliable systems, I develop high-performance web applications designed to deliver 
                    a smooth user experience regardless of network constraints. My approach combines clean software architecture (Clean Code, TypeScript) 
                    with modern, responsive interfaces (React, Tailwind CSS).
                </p>

                <p className="text-lg text-slate-400 leading-relaxed text-center">
                    Driven by curiosity and technical rigor, I enjoy solving complex problems and turning concrete ideas into robust, scalable software.
                </p>
            </div>
            <div className="flex flex-col gap-3  min-w-72 mb-12">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 mb-4 p-4 text-center uppercase">MY SKILLS</h2>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                    {skillsList.map((skill) => (
                        <div key={skill.id} className="p-4 sm:p-6 rounded-xl shadow-md border-white/10  border-2 transition-all hover:shadow-lg  hover:cursor-pointer min-w-2" >
                            <h3 className="text:2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500  mb-2">{skill.title}</h3>
                            <p className="text-gray-600 text-sm sm:text-xl">{skill.els}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default About