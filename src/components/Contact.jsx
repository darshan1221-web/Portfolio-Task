import react from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from "react-icons/fa";

function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-200"
    >
        <div className="container  mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4">
                Get In <span className="text-blue">Touch</span>
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                 Let's Create A Project Together
            </p>
            <div className="grid grid-cols-1 pl-30 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        {/*Form starts here */}   
             <div className="">
                    <form action="" className="space-y-6">
                        <div className="">
                            <label htmlFor="name" className="block text-gray-300 mb-2">
                                Enter Your Name
                            </label>
                            <input type="text" className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none" />
                        </div>
                        <div className="">
                            <label htmlFor="name" className="block text-gray-300 mb-2">
                                Enter Your Email
                            </label>
                            <input type="email" className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none" />
                        </div>
                        <div className="">
                            <label htmlFor="name" className="block text-gray-300 mb-2">
                                Enter Your Message
                            </label>
                            <textarea type="text" className="w-full  bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none" />
                        </div>
                        <button type="submit" className="w-full px-6 py-3 bg-blue rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer">
                            Submit 
                        </button>
                    </form>
                </div>   {/*Form ends here */}  

                {/* contact information */}
                <div className="space-y-8 mt-5">
                    <div className="flex items-start">
                        <div className="text-blue text-2xl mr-4">
                            <FaMapMarkerAlt/>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Location</h3>
                            <p className="text-gray-400"> Bhavnagar,Gujrat </p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <div className="text-blue text-2xl mr-4">
                            <FaEnvelope/>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Email</h3>
                            <p className="text-gray-400"> dasuwagheshvari@gmail.com </p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <div className="text-blue text-2xl mr-4">
                            <FaPhone/>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Number</h3>
                            <p className="text-gray-400">+91 83203 67605</p>
                        </div>
                    </div>

                    <div className="">
                        <h3 className="text-lg font-semibold mb-4">Reach Me Here :</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-purple hover:text-white transition duration-300">
                                <FaGithub/>
                            </a>
                       
                            <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-purple hover:text-white transition duration-300">
                                <FaLinkedin/>
                            </a>
                        
                            <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-purple hover:text-white transition duration-300">
                                <FaTwitter/>
                            </a>
                        
                            <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-purple hover:text-white transition duration-300">
                                <FaInstagram/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    </motion.div>
  );
}

export default Contact;
