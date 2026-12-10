import { Layout, Server, Binary, Wrench } from "lucide-react";

const CATEGORY_ICONS = {
  Layout,
  Server,
  Binary,
  Wrench,
};

const PRINCIPLES = [
  { num: "01", text: "CLARITY BEFORE COMPLEXITY" },
  { num: "02", text: "ACCESSIBILITY IS PART OF QUALITY" },
  { num: "03", text: "MEASURE, THEN OPTIMIZE" },
  { num: "04", text: "LEAVE THE CODE BETTER" },
];

const getAboutHighlights = (stats) => [
  {
    value: `${stats?.leetcode?.totalSolved ?? 746}`,
    suffix: "+",
    label: "LeetCode Solved",
    sub: `Rating ${stats?.leetcode?.rating ?? 1750}`,
  },
  {
    value: `${stats?.codechef?.rating ?? 1525}`,
    suffix: "",
    label: "CodeChef Rating",
    sub: `${stats?.codechef?.stars ?? 2}★ Coder • ${stats?.codechef?.totalSolved ?? 695}+ Solved`,
  },
  {
    value: "8.48",
    suffix: "/10",
    label: "B.Tech CGPA",
    sub: "Pre-final (3rd Year) • ABES",
  },
  {
    value: `${stats?.totalSolvedAll ?? 1572}`,
    suffix: "+",
    label: "Total DSA Solved",
    sub: `${stats?.github?.publicRepos ?? 23} Repos • 20+ PRs`,
  },
];

const getLiveProfileStats = (stats) => ({
  LeetCode: `${stats?.leetcode?.totalSolved ?? 746} Solved • Rating ${stats?.leetcode?.rating ?? 1750}`,
  GitHub: `${stats?.github?.publicRepos ?? 23} Repos • 20+ Merged PRs`,
  CodeChef: `${stats?.codechef?.stars ?? 2}★ Coder • Rating ${stats?.codechef?.rating ?? 1525}`,
  Codeforces: `Rating ${stats?.codeforces?.rating ?? 1022} • ${stats?.codeforces?.totalSolved ?? 36} Solved`,
  GeeksforGeeks: `${stats?.gfg?.totalSolved ?? 95} Solved • Active Practice`,
  LinkedIn: "Professional Network",
});

export { CATEGORY_ICONS, PRINCIPLES, getAboutHighlights, getLiveProfileStats };
