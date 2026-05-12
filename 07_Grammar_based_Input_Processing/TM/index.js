/**
 * @param {string} text Teks robots.txt
 * @returns {Object} Struktur hasil parsing untuk agent, allow/disallow, dan sitemap
 */
function parseRobots(text) {
  const summary = {
    agents: {},
    Sitemap: [],
  };

  let activeAgent = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();

    if (key === "user-agent") {
      activeAgent = value.toLowerCase();

      summary.agents[activeAgent] ??= {
        Allow: [],
        Disallow: [],
      };

      continue;
    }

    if (key === "sitemap") {
      summary.Sitemap.push(value);
      continue;
    }

    if (!activeAgent || !value) {
      continue;
    }

    if (key === "allow") {
      summary.agents[activeAgent].Allow.push(value);
    }

    if (key === "disallow") {
      summary.agents[activeAgent].Disallow.push(value);
    }
  }

  return summary;
}

module.exports = parseRobots;
