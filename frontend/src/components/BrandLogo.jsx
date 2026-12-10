import React from "react";

const BrandLogo = () => {
  return (
    <span className="brand-logo-wrap">
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 20H8.2L10.1 15.6H13.9L15.8 20H20L12 3ZM11.1 12.6L12 10.2L12.9 12.6H11.1Z" fill="currentColor" />
          <circle cx="19" cy="5" r="2.2" fill="#2DD4BF" />
        </svg>
      </span>
      <span className="brand-wordmark">
        Ajit<span className="brand-dot">.dev</span>
      </span>
    </span>
  );
};

export { BrandLogo };
export default BrandLogo;
