import react from "react"
import {motion} from "framer-motion"

function skills(){
    return(
      <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false }}
      id="skills"
      className="py-20 bg-dark-100"
      >

        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold  text-center mb-4">
                My  <span className="text-blue">Skills</span>
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                Technologies that i use
            </p>
                    {/*later i upgrade this and change the details */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor pointer">
                    <div className="flex items-center mb-4">
                        <h3 className="text-xl font-semibold">Frontend Development</h3>
                    </div>
                    <p className="text-gray-400 mb-4">Creating responsive, modern, and user-friendly web interfaces.</p>
                    <div className="flex flex-wrap gap-2">
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">React</spann>
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">JavaScript</spann>
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">HTML/CSS</spann>
                    </div>
                </div>

                 <div className="bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor pointer">
                    <div className="flex items-center mb-4">
                        <h3 className="text-xl font-semibold">Frontend Development</h3>
                    </div>
                    <p className="text-gray-400 mb-4">Creating responsive, modern, and user-friendly web interfaces.</p>
                    <div className="flex flex-wrap gap-2">
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">React</spann>
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">JavaScript</spann>
                        <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">HTML/CSS</spann>
                    </div>
                </div>
            </div>
        </div>

      </motion.div>
)}

export default skills 