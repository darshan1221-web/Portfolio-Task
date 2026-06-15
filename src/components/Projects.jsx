import react from "react";
import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false }}
      id="projects"
      className=" py-20 bg-dark-200"
    >
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4">
                My <span className="text-blue">Projects</span>
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                My Recent Projects
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                 {/*later i upgrade this and change the details */}
                {/* project cards its also valid if we create component for only this card*/}
                <div className="bg-dark-300 rounded-2xl overflow-hidden hover:-tarnslate-y-2 transition duration-300 cursor-pointer ">
                    <img src="" alt="project image" className="w-full h-60 object-cover"/>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">Mishwa Beauty & Hair Salon</h3>
                        <p className="text-gray-400 mb-4">description</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">HTML </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">CSS </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">Bootstrap </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">JavaScript </spann>
                        </div>
                        {/* two button */}
                        <div className="flex gap-2">
                            <a href="#" className="flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300">
                                View Here
                            </a>
                            <a href="#" className="flex-1 text-center px-4 py-2 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300">
                                See Code
                            </a>
                        </div>
                    </div>
                </div>
                
                  <div className="bg-dark-300 rounded-2xl overflow-hidden hover:-tarnslate-y-2 transition duration-300 cursor-pointer ">
                    <img src="" alt="project image" className="w-full h-60 object-cover"/>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">Mishwa Beauty & Hair Salon</h3>
                        <p className="text-gray-400 mb-4">description</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">HTML </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">CSS </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">Bootstrap </spann>
                           <spann className="px-3 py-1 bg-dark-400 rounded-full text-sm">JavaScript </spann>
                        </div>
                        {/* two button */}
                        <div className="flex gap-2">
                            <a href="#" className="flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300">
                                View Here
                            </a>
                            <a href="#" className="flex-1 text-center px-4 py-2 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300">
                                See Code
                            </a>
                        </div>
                    </div>
                </div>
                {/* project cards end*/}

            </div>
        </div>

    </motion.div>
  );
}

export default Projects;
