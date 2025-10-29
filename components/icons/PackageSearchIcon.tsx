import React from 'react';

interface IconProps {
  className?: string;
}

const PackageSearchIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h4" />
    <path d="m22 17-1.09-1.09a2 2 0 0 0-2.82 0L14 20" />
    <path d="M18 13h-2a2 2 0 0 0-2 2v2" />
    <circle cx="11.5" cy="11.5" r="4.5" />
    <path d="M15 15l3 3" />
  </svg>
);

export default PackageSearchIcon;