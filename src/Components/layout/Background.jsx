export default function Background({ children }){ // Added children prop
    return(
        // Added 'relative' and 'min-h-screen' to ensure the container wraps the content
        <div className="relative min-h-screen w-full py-6 bg-gray-900 overflow-hidden px-5">
            
            {/* The Background Layers (set to absolute and -z-10) */}
            <div className="absolute inset-0 -z-10 ">
                <div className="absolute inset-0 bg-linear-to-br from-black via-gray-900 to-black" />
                <div className="absolute -inset-[10%] opacity-50">
                    <div className="absolute top-1/3 left-1/3 w-[40%] aspect-square rounded-full bg-linear-to-r from-cyan-500 to-blue-500 blur-3xl" />
                    <div className="absolute bottom-1/3 right-1/3 w-[40%] aspect-square rounded-full bg-linear-to-r from-fuchsia-500 to-pink-500 blur-3xl" />
                </div>
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-px bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-70" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-px bg-linear-to-b from-transparent via-fuchsia-400 to-transparent opacity-70" />
                </div>
            </div>

            {/* The Content Layer */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}