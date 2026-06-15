import react from "react"
import {motion} from "framer-motion"
function Experience(){
return(
    <motion.div
     initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false }}
      id="experience"
      className="py-20 bg-dark-100">
        <div className="continer px-6 mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 ">Work 
                <span className="text-blue">Experience</span>
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                My Journey
            </p>
                {/*later i upgrade this and change the details */}
                {/* here's also valid if make different component file for this and use it. */}
            <div className="max-w-3xl mx-auto">
                <div className="space-y-12 ">
                    {/* this div is for whole card */}
                    <div className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-[2px] before:h-full before:bg-purple cursor-pointer hover:-translate-y-2 transition-all duration-300">
                        {/* this is for the dot. */}
                        <div className="absolute left-[-0.7rem] top-0 w-6 h-6 rounded-full bg-purple">

                        </div>
                         {/* box*/}
                        <div className="bg-dark-300 rounded-2xl p-6 ">
                            <div className="flex justify-between items-start mb-2 ">
                                <h3 className="text-xl font-semibold">Role</h3>
                                <span className="px-3 py-1 bg-purple/20 text-blue rounded-full text-xs md:text-sm">
                                Duration
                                </span>
                            </div>
                            <p className="text-gray-400 mb-2">Company</p>
                            <p className="text-gray-300 ">description</p>

                        </div>
                    </div>
                </div>
            </div>
        </div>

    </motion.div>
)
}

export default Experience