"use client"

const Card = () => {
    return (
        <div className="w-[350px] h-[400px] border border-zinc-400 rounded-2xl overflow-hidden">
            <img className="w-full h-[200px] object-cover" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.shutterstock.com%2Fshutterstock%2Fphotos%2F2284126663%2Fdisplay_1500%2Fstock-photo-data-science-and-big-data-technology-scientist-computing-analysing-and-visualizing-complex-data-2284126663.jpg&f=1&nofb=1&ipt=7e30bdb9feae30124adccaa0ec1026456d1c280ca23d1e9943d3ec846624d2f9" alt="" />
            <div className="px-4 py-2">
                <h1 className="mb-2 font-bold text-lg">Lorem ipsum dolor sit amet.</h1>
                <p className="text-sm text-zinc-500">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae dignissimos expedita et quae laborum inventore, error odit illum nihil. Earum sunt voluptates error.</p>
                <button onClick={() => {
                    console.log("Click")
                }} className="bg-blue-900 mt-3 text-white text-center w-full px-5 py-2">Click</button>
            </div>
        </div>
    )
}

export default Card