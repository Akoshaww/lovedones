import Nika1 from './img/Nika1.jpg'
import Nika2 from './img/Nika2.jpg'
import Nika3 from './img/Nika3.jpg'
import Nika4 from './img/Nika4.jpg'
export default function Nika(){
    return(
         <div className="w-full flex flex-col  gap-6 my-8">
              <div className=" relative p-0.5 rounded-3xl bg-[conic-gradient(from_0deg,#ff0000,#eeff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]">
               
                <div className="bg-gray-950 rounded-[22px] py-8 px-4 flex flex-col gap-3">
                  <p className="text-2xl sm:text-2xl font-mono text-white text-center text-wrap sm:mx-6 leading-relaxed">
                   Ника, желаю тебе ещё больших успехов и
                    достижений в наступившем новом году. 
                    Я рад и благодарен каждому совету, и лучику 
                   света который давал мне направление в жизни. Спасибо!❤️
                  </p>
                </div>
              </div>
        
              
              <div className="relative p-0.5 rounded-2xl bg-[conic-gradient(from_0deg,#00f2ff,#7a00ff,#ff00c8,#00f2ff)]">
                <div className="flex p-6 sm:p-10 rounded-[22px] sm:justify-around bg-gray-950 gap-7 overflow-x-auto custom-scrollbar">
                  <img 
                    src={Nika3} 
                    alt="Kashmir 4" 
                    className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
                  />
                  <img 
                    src={Nika1} 
                    alt="Kashmir 1" 
                    className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
                  />
                  <img 
                    src={Nika2} 
                    alt="Kashmir 2" 
                    className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
                  />
                  
                  <img 
                    src={Nika4} 
                    alt="Kashmir 3" 
                    className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
                  />
                </div>
              </div>
        
            </div>
    )
}