// Mozaik v2.1 / Explore 2.2 — Communities discovery prototype (no dependencies)
// All content below is sample data. Search, filters, sorting and "Load more" run
// entirely in the browser; nothing is sent to a backend and no membership is created.
(function () {
  "use strict";

  var PAGE_SIZE = 6;

  var communities = [
    {
      id: "open-source",
      name: "Open Source",
      handle: "open-source",
      description: "Building in the open. Sharing knowledge, tools and ideas without unnecessary barriers.",
      topics: ["Open Source", "Community", "Tools"],
      members: 340,
      activityAt: "2026-12-18",
      activityLabel: "Active Dec 18",
      createdAt: "2024-01-10",
      featured: true,
      cover: "cover-open-source",
      icon: "OS",
      iconTone: "lime",
      detail: "community.html"
    },
    {
      id: "ai-ml",
      name: "AI & Machine Learning",
      handle: "ai-ml",
      description: "Accessible AI, explored by its creators. Research notes, experiments and honest discussion.",
      topics: ["AI", "Research", "Ethics"],
      members: 285,
      activityAt: "2026-12-19",
      activityLabel: "Active Dec 19",
      createdAt: "2024-03-02",
      featured: true,
      cover: "cover-ai",
      icon: "AI",
      iconTone: "uv",
      detail: null
    },
    {
      id: "design-systems",
      name: "Design Systems Guild",
      handle: "design-systems",
      description: "Tokens, components and the messy human work of keeping interfaces consistent.",
      topics: ["Design", "Frontend", "Accessibility"],
      members: 412,
      activityAt: "2026-12-20",
      activityLabel: "Active Dec 20",
      createdAt: "2024-06-15",
      featured: false,
      cover: "cover-design",
      icon: "DS",
      iconTone: "coral",
      detail: null
    },
    {
      id: "web-performance",
      name: "Web Performance Club",
      handle: "web-performance",
      description: "Faster pages, measured honestly. Core Web Vitals, tooling and field data.",
      topics: ["Web", "Performance", "Tooling"],
      members: 198,
      activityAt: "2026-12-17",
      activityLabel: "Active Dec 17",
      createdAt: "2024-02-20",
      featured: false,
      cover: "cover-fallback-1",
      icon: "WP",
      iconTone: "lime",
      detail: null
    },
    {
      id: "security-circle",
      name: "Security Circle",
      handle: "security-circle",
      description: "Threat models, responsible disclosure and practical hardening for small teams.",
      topics: ["Security", "Privacy"],
      members: 126,
      activityAt: "2026-12-14",
      activityLabel: "Active Dec 14",
      createdAt: "2024-08-01",
      featured: false,
      cover: "cover-fallback-2",
      icon: "SC",
      iconTone: "ink",
      detail: null
    },
    {
      id: "data-analytics",
      name: "Data & Analytics",
      handle: "data-analytics",
      description: "From messy spreadsheets to trustworthy dashboards. Methods, tools and questions that keep data honest.",
      topics: ["Data", "Analytics", "Visualization", "SQL"],
      members: 154,
      activityAt: "2026-12-12",
      activityLabel: "Active Dec 12",
      createdAt: "2024-04-11",
      featured: false,
      cover: "cover-fallback-3",
      icon: "DA",
      iconTone: "uv",
      detail: null
    },
    {
      id: "mobile-craft",
      name: "Mobile Craft",
      handle: "mobile-craft",
      description: "Native and cross-platform mobile work, from first sketch to store release.",
      topics: ["Mobile", "iOS", "Android"],
      members: 88,
      activityAt: "2026-12-08",
      activityLabel: "Active Dec 8",
      createdAt: "2024-09-10",
      featured: false,
      cover: "cover-fallback-4",
      icon: "MC",
      iconTone: "coral",
      detail: null
    },
    {
      id: "devops-cloud",
      name: "DevOps & Cloud",
      handle: "devops-cloud",
      description: "Reliable systems, calm on-call and infrastructure that people can understand.",
      topics: ["DevOps", "Cloud", "SRE"],
      members: 172,
      activityAt: "2026-12-15",
      activityLabel: "Active Dec 15",
      createdAt: "2024-05-05",
      featured: false,
      cover: "cover-devops",
      icon: "DC",
      iconTone: "ink",
      detail: null
    },
    {
      id: "hardware-iot",
      name: "Hardware & IoT",
      handle: "hardware-iot",
      description: "Boards, sensors and the joy of making physical things blink.",
      topics: ["Hardware", "IoT"],
      members: 64,
      activityAt: "2026-11-29",
      activityLabel: "Active Nov 29",
      createdAt: "2024-10-01",
      featured: false,
      cover: "cover-fallback-1",
      icon: "HI",
      iconTone: "lime",
      detail: null
    },
    {
      id: "open-source-maintainers",
      name: "Open Source Maintainers",
      handle: "open-source-maintainers",
      description: "Sharing the unglamorous work of issue triage, release notes, contributor onboarding and saying no with care.",
      topics: ["Open Source", "Maintainership", "Community", "Burnout", "Governance"],
      members: 73,
      activityAt: "2026-12-19",
      activityLabel: "Active Dec 19",
      createdAt: "2025-01-15",
      featured: false,
      cover: "cover-fallback-2",
      icon: "OM",
      iconTone: "uv",
      detail: null
    },
    {
      id: "game-dev",
      name: "Game Dev Guild",
      handle: "game-dev",
      description: "Small teams, weird prototypes and the long road from jam build to release.",
      topics: ["Games", "Graphics", "Sound"],
      members: 143,
      activityAt: "2026-12-18",
      activityLabel: "Active Dec 18",
      createdAt: "2024-07-07",
      featured: false,
      cover: "cover-game",
      icon: "GD",
      iconTone: "coral",
      detail: null
    },
    {
      id: "quiet-makers",
      name: "Quiet Makers",
      handle: "quiet-makers",
      description: "",
      topics: [],
      members: null,
      activityAt: null,
      activityLabel: null,
      createdAt: "2026-11-20",
      featured: false,
      cover: "cover-fallback-3",
      icon: "QM",
      iconTone: "ink",
      detail: null
    }
  ];

  var state = {
    query: "",
    topic: "all",
    sort: "popular",
    visible: PAGE_SIZE
  };

  var searchTimer = null;
  var els = {};

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function coverMarkup(community, className) {
    var isFallback = community.cover.indexOf("cover-fallback") === 0;
    var label = (isFallback ? "Geometric fallback cover for " : "Geometric cover for ") + community.name;
    return (
      '<div class="' + className + " " + escapeHTML(community.cover) + '" role="img" aria-label="' + escapeHTML(label) + '">' +
        '<span class="cover-hex" aria-hidden="true"></span>' +
        '<span class="cover-tile" aria-hidden="true"></span>' +
      "</div>"
    );
  }

  function iconMarkup(community) {
    return '<span class="ccard-icon icon-' + escapeHTML(community.iconTone) + '" aria-hidden="true">' + escapeHTML(community.icon) + "</span>";
  }

  function visibilityMarkup() {
    return (
      '<span class="vis-badge">' +
        '<svg class="sym sym-community" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" fill="currentColor"/></svg>' +
        "Public" +
      "</span>"
    );
  }

  function tagsMarkup(community) {
    if (!community.topics.length) return "";
    var shown = community.topics.slice(0, 3);
    var extra = community.topics.length - shown.length;
    var items = shown.map(function (topic) {
      return "<li>" + escapeHTML(topic) + "</li>";
    }).join("");
    if (extra > 0) {
      items += '<li class="topic-more" aria-label="' + extra + " more topic" + (extra === 1 ? "" : "s") + '">+' + extra + "</li>";
    }
    return '<ul class="topic-tags" aria-label="Topics">' + items + "</ul>";
  }

  function metaMarkup(community) {
    var parts = [];
    if (community.members !== null) {
      parts.push(
        '<span class="ccard-meta-item">' +
          '<svg class="sym sym-people" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" style="stroke:var(--ink);stroke-width:1.5"/></svg>' +
          community.members + " members" +
        "</span>"
      );
    }
    if (community.activityLabel) {
      parts.push('<span class="ccard-meta-item">' + escapeHTML(community.activityLabel) + "</span>");
    }
    if (!parts.length) return "";
    return '<div class="ccard-meta">' + parts.join("") + "</div>";
  }

  function actionsMarkup(community) {
    var name = escapeHTML(community.name);
    var view;
    if (community.detail) {
      view = '<a class="btn btn-primary btn-sm" href="' + escapeHTML(community.detail) + '" aria-label="View ' + name + ' community">View community</a>';
    } else {
      view = '<button class="btn btn-primary btn-sm" type="button" data-view-demo aria-label="View ' + name + ' community — prototype note">View community</button>';
    }
    return (
      '<div class="ccard-actions">' +
        view +
        '<button class="btn btn-sm" type="button" data-join aria-label="Join ' + name + ' — prototype note">Join</button>' +
      "</div>" +
      '<p class="ccard-note" data-card-note role="status" aria-live="polite" hidden></p>'
    );
  }

  function cardMarkup(community, featured) {
    var headingId = "community-" + community.id + "-title";
    var articleClass = featured ? "fcard" : "ccard";
    var coverClass = featured ? "fcard-cover" : "ccard-cover";
    var description = community.description
      ? '<p class="ccard-desc">' + escapeHTML(community.description) + "</p>"
      : '<p class="ccard-desc ccard-desc--empty">No description yet.</p>';
    var missingNote = (!community.description && !community.topics.length && community.members === null && !community.activityLabel)
      ? '<p class="ccard-empty-note">New community — details are still being added.</p>'
      : "";

    return (
      '<article class="' + articleClass + '" data-card="' + escapeHTML(community.id) + '" aria-labelledby="' + headingId + '">' +
        coverMarkup(community, coverClass) +
        '<div class="ccard-body">' +
          '<div class="ccard-top">' +
            iconMarkup(community) +
            '<div class="ccard-title-wrap">' +
              '<h3 id="' + headingId + '">' + escapeHTML(community.name) + "</h3>" +
              '<p class="ccard-handle">@' + escapeHTML(community.handle) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="ccard-badges">' +
            visibilityMarkup() +
            (featured ? '<span class="featured-badge">Featured</span>' : "") +
            '<span class="sample-chip">Sample</span>' +
          "</div>" +
          description +
          tagsMarkup(community) +
          metaMarkup(community) +
          missingNote +
          actionsMarkup(community) +
        "</div>" +
      "</article>"
    );
  }

  function filteredCommunities() {
    var query = state.query.trim().toLowerCase();
    return communities.filter(function (community) {
      var haystack = (community.name + " " + community.handle + " " + community.description).toLowerCase();
      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var matchesTopic = state.topic === "all" || community.topics.indexOf(state.topic) !== -1;
      return matchesQuery && matchesTopic;
    }).sort(function (a, b) {
      if (state.sort === "newest") {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (state.sort === "active") {
        if (!a.activityAt && !b.activityAt) return 0;
        if (!a.activityAt) return 1;
        if (!b.activityAt) return -1;
        return b.activityAt.localeCompare(a.activityAt);
      }
      var aMembers = a.members === null ? -1 : a.members;
      var bMembers = b.members === null ? -1 : b.members;
      if (bMembers !== aMembers) return bMembers - aMembers;
      return a.name.localeCompare(b.name);
    });
  }

  function hasFilters() {
    return state.query.trim() !== "" || state.topic !== "all" || state.sort !== "popular";
  }

  function render() {
    var results = filteredCommunities();
    var featured = results.filter(function (community) { return community.featured; });
    var standard = results.filter(function (community) { return !community.featured; });
    var visibleStandard = standard.slice(0, state.visible);

    els.featuredGrid.innerHTML = featured.map(function (community) {
      return cardMarkup(community, true);
    }).join("");
    els.communityGrid.innerHTML = visibleStandard.map(function (community) {
      return cardMarkup(community, false);
    }).join("");

    els.featuredSection.hidden = featured.length === 0;
    els.communityGrid.hidden = standard.length === 0;
    els.gridNote.hidden = !(results.length > 0 && standard.length === 0);
    els.emptyState.hidden = results.length !== 0;
    els.loadMoreWrap.hidden = standard.length <= state.visible;

    var shown = featured.length + visibleStandard.length;
    els.resultCount.textContent = results.length === 0
      ? "No communities match your filters."
      : "Showing " + shown + " of " + results.length + " sample communities";

    els.clearFilters.disabled = !hasFilters();

    var remaining = Math.max(0, standard.length - state.visible);
    els.loadMoreNote.textContent = remaining > 0
      ? remaining + " more sample " + (remaining === 1 ? "community" : "communities") + "."
      : "";
  }

  function resetFilters() {
    state.query = "";
    state.topic = "all";
    state.sort = "popular";
    state.visible = PAGE_SIZE;
    els.searchInput.value = "";
    els.topicFilter.value = "all";
    els.sortFilter.value = "popular";
    render();
  }

  function showCardNote(button, message) {
    var card = button.closest("[data-card]");
    if (!card) return;
    var note = card.querySelector("[data-card-note]");
    if (!note) return;
    note.textContent = message;
    note.hidden = false;
  }

  function populateTopics() {
    var topics = [];
    communities.forEach(function (community) {
      community.topics.forEach(function (topic) {
        if (topics.indexOf(topic) === -1) topics.push(topic);
      });
    });
    topics.sort(function (a, b) {
      var al = a.toLowerCase();
      var bl = b.toLowerCase();
      return al < bl ? -1 : al > bl ? 1 : 0;
    });
    topics.forEach(function (topic) {
      var option = document.createElement("option");
      option.value = topic;
      option.textContent = topic;
      els.topicFilter.appendChild(option);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    els = {
      searchForm: document.getElementById("community-search-form"),
      searchInput: document.getElementById("community-search"),
      topicFilter: document.getElementById("topic-filter"),
      sortFilter: document.getElementById("sort-filter"),
      clearFilters: document.getElementById("clear-filters"),
      resultCount: document.getElementById("result-count"),
      featuredSection: document.getElementById("featured-section"),
      featuredGrid: document.getElementById("featured-grid"),
      communityGrid: document.getElementById("community-grid"),
      gridNote: document.getElementById("grid-note"),
      emptyState: document.getElementById("empty-state"),
      emptyClear: document.getElementById("empty-clear"),
      loadMoreWrap: document.getElementById("load-more-wrap"),
      loadMore: document.getElementById("load-more"),
      loadMoreNote: document.getElementById("load-more-note")
    };

    if (!els.searchForm || !els.communityGrid) return;

    populateTopics();

    els.searchInput.addEventListener("input", function () {
      state.query = els.searchInput.value;
      state.visible = PAGE_SIZE;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(render, 120);
    });

    els.topicFilter.addEventListener("change", function () {
      state.topic = els.topicFilter.value;
      state.visible = PAGE_SIZE;
      render();
    });

    els.sortFilter.addEventListener("change", function () {
      state.sort = els.sortFilter.value;
      state.visible = PAGE_SIZE;
      render();
    });

    els.searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      render();
      els.resultCount.focus();
    });

    els.clearFilters.addEventListener("click", function () {
      resetFilters();
      els.searchInput.focus();
    });

    els.emptyClear.addEventListener("click", function () {
      resetFilters();
      els.searchInput.focus();
    });

    els.loadMore.addEventListener("click", function () {
      var firstNewIndex = state.visible;
      state.visible += PAGE_SIZE;
      render();
      var cards = els.communityGrid.querySelectorAll(".ccard");
      var target = cards[firstNewIndex];
      if (target) {
        var heading = target.querySelector("h3");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus();
        }
      } else {
        els.loadMore.focus();
      }
    });

    document.addEventListener("click", function (event) {
      var join = event.target.closest("[data-join]");
      if (join) {
        showCardNote(join, "Prototype only — no membership request was sent. Phase 2 will connect Join.");
        return;
      }
      var view = event.target.closest("[data-view-demo]");
      if (view) {
        showCardNote(view, "Community detail is not part of Explore 2.2. Open Source is the only sample detail page.");
      }
    });

    render();
  });
})();
