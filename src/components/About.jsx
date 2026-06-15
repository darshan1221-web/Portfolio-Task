import react from "react";
import { motion } from "framer-motion";
function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {" "}
        {/*heading here */}
        <h2 className="text-3xl font-bold text-center mb-4">
          About <span className="text-blue">Me</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto">
          Building scalable digital experiences with modern web technologies and
          a focus on performance, usability, and clean architecture.
        </p>
      </div>

      {/*image section and about para.*/}

      <div className="flex flex-col md:flex-row items-center gap-12 mx-auto p-5">
        <div className="md:w-1/2 rounded-2xl overflow-hidden">
          {/* upload image */}
          <motion.img
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            src="/images/image.jpeg"
            alt="profile picture"
            className="w-full h-auto object-cover rounded-3xl "
          />
        </div>

        {/* about me para. */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }}
          className="md:w-1/2 "
        >
          <div className="rounded-2xl mr-">
            <h3 className="text-2xl font-semibold text-center mb-6">
              My <span className="text-blue">Journey</span>
            </h3>
            <p className="text-gray-300 mb-6 ">
              I am a Full Stack Developer passionate about building modern,
              scalable, and user-friendly web applications. I enjoy turning
              complex problems into simple and efficient digital solutions while
              continuously learning new technologies and best practices.
            </p>
            {/* highlight's  later i change this details and upgrade it.*/}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
                <h2 className="text-blue text-3xl mb-4">Clean Code</h2>
                <p className="text-gray-400">
                  write a clean code, easy to understand
                </p>
              </div>
              <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
                <h2 className="text-blue text-3xl mb-4">Problem Solving</h2>
                <p className="text-gray-400">
                  Transforming complex business requirements into efficient and
                  user-friendly solutions.
                </p>
              </div>
              <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
                <h2 className="text-blue text-3xl mb-4">Continuous Learning</h2>
                <p className="text-gray-400">
                  Constantly exploring new technologies, frameworks, and
                  development methodologies.
                </p>
              </div>
              <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
                <h2 className="text-blue text-3xl mb-4">Clean Architecture</h2>
                <p className="text-gray-400">
                  Writing maintainable, reusable, and scalable code following
                  industry best practices.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
export default About;
