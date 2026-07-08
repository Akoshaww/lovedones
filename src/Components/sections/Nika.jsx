import Nika1 from './img/Nika1.jpg'
import Nika2 from './img/Nika2.jpg'
import Nika3 from './img/Nika3.jpg'
import Nika4 from './img/Nika4.jpg'
import { motion } from "motion/react"

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 40, // Мягкое смещение вниз, без экстрима
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",   // Вместо прыгучей пружины используем плавный переход
      ease: "easeOut", // Замедление в конце анимации
      duration: 1.2    // Делаем анимацию долгой и размеренной (1.2 секунды)
    }
  }
};


export default function Nika() {
  return (
    <div className="w-full flex flex-col  gap-20 mb-20 ">



      <motion.div 
  variants={cardVariants}
  initial="offscreen"
  whileInView="onscreen"
  // Увеличиваем amount, чтобы анимация срабатывала только при глубоком скролле
  viewport={{ once: false, amount: 0.6 }} 
  className="relative p-0.5 rounded-2xl bg-[conic-gradient(from_0deg,#00f2ff,#7a00ff,#ff00c8,#00f2ff)]"
>
  <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    // Добавляем viewport для текста, чтобы он не проступал заранее
    viewport={{ once: false, amount: 0.6 }}
    transition={{ 
      duration: 1.5, 
      delay: 0.4     
    }}
    className="flex p-6 sm:p-10 rounded-[22px] sm:justify-around bg-gray-950 gap-7 overflow-x-auto custom-scrollbar"
  >
    <img src={Nika3} alt="Kashmir 4" className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" />
    <img src={Nika1} alt="Kashmir 1" className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" />
    <img src={Nika2} alt="Kashmir 2" className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" />
    <img src={Nika4} alt="Kashmir 3" className="rounded-2xl h-64 w-auto object-cover shrink-0 border border-white/10" />
  </motion.div>
</motion.div>
      <motion.div
        variants={cardVariants}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: false, amount: 0.001}} // Сработает сразу, как только покажется край карточки
        className="relative p-0.5 rounded-3xl bg-[conic-gradient(from_0deg,#ff0000,#eeff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]"
      >
        {/* Внутренний блок с текстом проявляется еще медленнее */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            duration: 1.5, // Текст плавно проступает в течение 1.5 секунд
            delay: 0.4     // Начинает проявляться чуть позже, когда рамка уже встала
          }}
          className="bg-gray-950 rounded-[22px] py-8 px-4 flex flex-col gap-3"
        >
          <p className="text-2xl sm:text-2xl font-mono text-white text-center text-wrap sm:mx-6 leading-relaxed">
            Ника, желаю тебе ещё больших успехов и
            достижений и чем старее ты будешь
            тем больше счастья у тебя в жизни будет.
            Я рад и благодарен каждому совету, и помощи которую ты мне дала. Спасибо!❤️
          </p>
        </motion.div>
      </motion.div>

    </div>
  )
}