import kashmir1 from './img/kashmir1.jpg'
import kashmir2 from './img/kashmir2.jpg'
import kashmir3 from './img/kashmir3.jpg'
import kashmir4 from './img/kashmir4.jpg'
export default function Daniel(){
    return(
        <div className="w-full flex flex-col gap-6 my-8">
      
      {/* --- Text Section --- */}
      <div className="relative p-0.5 rounded-3xl bg-[conic-gradient(from_0deg,#ff0000,#eeff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]">
        {/* Inner container with background color to hide the center of the gradient */}
        <div className="bg-gray-950 rounded-[22px] py-8 px-4 flex flex-col gap-3">
          <p className="text-2xl sm:text-3xl font-mono text-white text-center text-wrap sm:mx-6 leading-relaxed">
            Даня браток, братишка мой. Я очень рад, что новый год встречаю с тобой, 
            и благодарен за помощь и дружбу которая есть у нас. 
            Человек не из простой лиги, желаю тебе успехов и
            достижений больше чем имеешь сейчас. Счастья, и здоровья.
          </p>
        </div>
      </div>

      {/* --- Image Section --- */}
      <div className="relative p-0.5 rounded-3xl bg-[conic-gradient(from_0deg,#00f2ff,#7a00ff,#ff00c8,#00f2ff)]">
        <div className="flex p-6 sm:p-10 sm:justify-around rounded-[22px] bg-gray-950 gap-7 overflow-x-auto custom-scrollbar">
          <img 
            src={kashmir1} 
            alt="Kashmir 1" 
            className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
          />
          <img 
            src={kashmir2} 
            alt="Kashmir 2" 
            className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
          />
          <img 
            src={kashmir4} 
            alt="Kashmir 4" 
            className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
          />
          <img 
            src={kashmir3} 
            alt="Kashmir 3" 
            className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" 
          />
        </div>
      </div>

    </div>
    )
}