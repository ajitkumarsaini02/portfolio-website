const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

const getConnectLinks = (personalInfo) =>
  [
    { label: "GitHub", href: personalInfo.socials?.github },
    { label: "LinkedIn", href: personalInfo.socials?.linkedin },
    { label: "LeetCode", href: personalInfo.socials?.leetcode },
    { label: "CodeChef", href: personalInfo.socials?.codechef },
    { label: "Codeforces", href: personalInfo.socials?.codeforces },
    {
      label: "Email",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`,
    },
  ].filter((item) => item.href);

export { QUICK_LINKS, getConnectLinks };
