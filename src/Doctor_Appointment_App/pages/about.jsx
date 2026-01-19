import React from 'react'
import { assets } from '../../assets/assets'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div>

      <div className='text-center text-3xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className='my-10 flex flex-col md:flex-row gap-12'
      >
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'
        >
          <p>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
          <p>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
        </motion.div>
      </motion.div>


      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-smeibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <motion.div
          whileHover={{ scale: 1.02, backgroundColor: '#5f6FFF', color: '#fff' }}
          transition={{ duration: 0.3 }}
          className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] transition-all duration-300 text-gray-600 cursor-pointer'
        >
          <b>Efficiency:</b>
          <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02, backgroundColor: '#5f6FFF', color: '#fff' }}
          transition={{ duration: 0.3 }}
          className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] transition-all duration-300 text-gray-600 cursor-pointer'
        >
          <b>Convenience:</b>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02, backgroundColor: '#5f6FFF', color: '#fff' }}
          transition={{ duration: 0.3 }}
          className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] transition-all duration-300 text-gray-600 cursor-pointer'
        >
          <b>Personalization:</b>
          <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
        </motion.div>
      </div>

    </div>
  )
}

export default About