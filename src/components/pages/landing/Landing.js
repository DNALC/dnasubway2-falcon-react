import React from 'react';
import ReactDOM from 'react-dom';
import Hero from './Hero';
import NavbarStandard from './NavbarStandard';
import Partners from './Partners';
import Processes from './Processes';
import Services from './Services';
import Testimonial from './Testimonial';
import Cta from './Cta';
import FooterStandard from './FooterStandard';
import NavBarTop from 'components/doc-components/NavBarTop';
import NavbarTop from 'components/navbar/top/NavbarTop';

import AppBarMui from '../BlueLine/AppBar';
import { motion, useInView, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { darkBlue } from '../BlueLine/components/Colors';




const Landing = () => {
// const {scrollY}=useScroll();
// const y1=useTransform(scrollY,[0,300],[0,200]);
// const y2 = useTransform(scrollY, [0, 300], [0, -100]);
// const [ref, inView, entry] = useInView({
 
// });
// const variants = {
//   visible: { opacity: 1, scale: 1, y: 0 },
//   hidden: {
//     opacity: 0,
//     scale: 0.65,
//     y: 50
//   }
// };
  return (
    <div style={{minHeight:'100dvh', backgroundColor:darkBlue}}>
     {/* <NavbarTop/> */}

     <AppBarMui/>


      <Hero />
      {/* <motion.div className="box" style={{ y: y1, x: -50 }} />
      <motion.div
        className="box"
        style={{ y: y2, x: 50, background: 'salmon' }}
      />
      <div style={{ height: 500 }} />
      <div style={{ position: 'fixed', top: 0, left: 0 }}>
        {' '}
        {'is in view? ' + inView}
      </div>
      <motion.div
        animate={inView ? 'visible' : 'hidden'}
        variants={variants}
        transition={{ duration: 2, ease: 'easeOut' }}
        ref={ref}
        className="magic"
      /> */}
      {/* <Processes /> */}

      {/* {false && <Testimonial />}
      {false && <Cta />}
      {false && <FooterStandard />} */}
    </div >
  );
};

export default Landing;
