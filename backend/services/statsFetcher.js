import {
  getCachedStats,
  setCachedStats,
  initialStatsFallback,
} from "./statsCache.js";

const STATS_API =
  "https://coding-profile-service-v2-0.onrender.com/stats?leetcode=ajitkumarsaini02&codechef=ajitsaini94&gfg=ajitkumarsaini02&codeforces=ajitkumarsaini02";
const GITHUB_API = "https://api.github.com/users/ajitkumarsaini02";
const CF_API = "https://codeforces.com/api/user.info?handles=ajitkumarsaini02";

const pickPlatform = (statsData, name) => {
  if (Array.isArray(statsData?.profiles)) {
    return statsData.profiles.find((p) => p.platform === name) || {};
  }
  return statsData?.[name] || {};
};

const fetchUnifiedStats = async (forceFresh = false) => {
  const cached = getCachedStats();
  if (cached && !forceFresh) return cached;

  try {
    const headers = process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {};
    const bust = forceFresh ? `&_t=${Date.now()}` : "";
    const [statsRes, ghRes, cfRes] = await Promise.allSettled([
      fetch(`${STATS_API}${bust}`, { signal: AbortSignal.timeout(10000) }),
      fetch(GITHUB_API, { headers, signal: AbortSignal.timeout(6000) }),
      fetch(CF_API, { signal: AbortSignal.timeout(6000) }),
    ]);

    const statsData =
      statsRes.status === "fulfilled" && statsRes.value.ok
        ? await statsRes.value.json()
        : null;
    const ghData =
      ghRes.status === "fulfilled" && ghRes.value.ok
        ? await ghRes.value.json()
        : null;
    const cfJson =
      cfRes.status === "fulfilled" && cfRes.value.ok
        ? await cfRes.value.json()
        : null;
    const cfUser =
      cfJson?.status === "OK" && Array.isArray(cfJson.result)
        ? cfJson.result[0]
        : null;

    const base = initialStatsFallback;
    const lc = pickPlatform(statsData, "leetcode");
    const cc = pickPlatform(statsData, "codechef");
    const cf = pickPlatform(statsData, "codeforces");
    const gfg = pickPlatform(statsData, "gfg");

    const lcSolved = Number(
      lc.totalSolved || lc.solved || base.leetcode.totalSolved,
    );
    const ccSolved = Number(
      cc.totalSolved || cc.solved || base.codechef.totalSolved,
    );
    const cfSolved = Number(
      cf.totalSolved || cfUser?.totalSolved || base.codeforces.totalSolved,
    );
    const gfgSolved = Number(
      gfg.totalSolved || gfg.solved || base.gfg.totalSolved,
    );

    const unified = {
      leetcode: {
        totalSolved: lcSolved,
        rating: Number(lc.rating || base.leetcode.rating),
        maxRating: Number(lc.maxRating || lc.rating || base.leetcode.maxRating),
        badge: lc.badge || base.leetcode.badge,
        streak: base.leetcode.streak,
      },
      codechef: {
        stars: Number(
          cc.stars?.toString().replace(/\D/g, "") || base.codechef.stars,
        ),
        rating: Number(cc.rating || base.codechef.rating),
        maxRating: Number(
          cc.maxRating || cc.highestRating || base.codechef.maxRating,
        ),
        globalRank: Number(cc.globalRank || base.codechef.globalRank),
        totalSolved: ccSolved,
        contestsParticipated: Number(
          cc.contestsParticipated || base.codechef.contestsParticipated,
        ),
      },
      codeforces: {
        rating: Number(cfUser?.rating || cf.rating || base.codeforces.rating),
        rank: cfUser?.rank || cf.rank || base.codeforces.rank,
        maxRating: Number(
          cfUser?.maxRating || cf.maxRating || base.codeforces.maxRating,
        ),
        totalSolved: cfSolved,
      },
      gfg: {
        totalSolved: gfgSolved,
        codingScore: Number(gfg.codingScore || base.gfg.codingScore),
        campusRank: Number(gfg.campusRank || base.gfg.campusRank),
      },
      github: {
        publicRepos: Number(ghData?.public_repos ?? base.github.publicRepos),
        followers: Number(ghData?.followers ?? base.github.followers),
        pullRequests: base.github.pullRequests,
      },
      totalSolvedAll: lcSolved + ccSolved + cfSolved + gfgSolved,
    };

    return setCachedStats(unified);
  } catch (error) {
    console.warn(
      "⚠️  [StatsFetcher] Fetch error, returning fallback:",
      error.message,
    );
    return cached || initialStatsFallback;
  }
};

export { fetchUnifiedStats };
export default fetchUnifiedStats;
