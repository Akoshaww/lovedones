export default function NewYearGreeting() {
  return (
    <div className="flex flex-col items-center gap-16 p-4 my-15">
      <div className="relative p-[1.5px] rounded-full overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.5)] bg-[conic-gradient(from_0deg,#ff0000,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]">
        <div className="bg-slate-950/90 backdrop-blur-md px-12 py-3 rounded-full">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-[0.2em] uppercase">
            Happy birthday!
          </h1>
        </div>
      </div>

 
      <div className="max-w-2xl text-center space-y-8">
        <h2 className="text-xl md:text-2xl  gap-4 font-bold text-transparent bg-clip-text bg-linear-to-r from-white via-gray-300 to-gray-500">
          For one of my closest friends <br />
           <span className="text-cyan-400 ">Veronika</span> {/*and <span className="text-fuchsia-400">Daniel/Kashmir</span> */}
        </h2>
        
        <p className="text-lg text-gray-400 font-medium italic opacity-90">
          "respect u and i wish the best i can even wish"
        </p>
      </div>

    </div>
  );
}