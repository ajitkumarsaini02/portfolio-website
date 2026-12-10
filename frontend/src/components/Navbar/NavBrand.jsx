import React from "react";
import { motion } from "framer-motion";
import BrandLogo from "../BrandLogo";

const NavBrand = ({ handleNavClick }) => {
  return (
    <motion.a
      href="/"
      className="logo"
      onClick={(e) => handleNavClick(e, "hero")}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <BrandLogo />
    </motion.a>
  );
};

export { NavBrand };
export default NavBrand;
