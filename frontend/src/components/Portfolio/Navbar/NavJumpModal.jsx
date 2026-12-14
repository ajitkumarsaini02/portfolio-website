import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";

const NavJumpModal = ({ open, onClose, query, setQuery, options }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="mp-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="mp-jump-modal"
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ position: "relative" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--mp-text-muted)",
              }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to section or action..."
              className="mp-input"
              style={{ paddingLeft: "36px" }}
              autoFocus
            />
          </div>
          <div
            className="mp-jump-list"
            style={{ maxHeight: "320px", overflowY: "auto" }}
          >
            {options.map((item) => (
              <button
                key={item.label}
                type="button"
                className="mp-jump-item"
                onClick={item.action}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} style={{ color: "var(--mp-accent)" }} />
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default NavJumpModal;
