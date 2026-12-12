/* ==========================================================================
   ShubhInvite — Shared Multi-Page Header, Footer, Checkout Modal & Utilities
   ========================================================================== */

window.ShubhApp = {
  escapeHtml: function (str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  showToast: function (msg) {
    var t = document.getElementById("shubhToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "shubhToast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__shubhToastTimer);
    window.__shubhToastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 3200);
  },

  getQueryParam: function (key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  },

  mountChrome: function (activePage) {
    var navItems = [
      { id: "templates", label: "50 Themes", href: "templates.html" },
      { id: "builder", label: "Live Studio", href: "builder.html" },
      { id: "how", label: "How It Works", href: "how-it-works.html" },
      { id: "pricing", label: "Pricing", href: "pricing.html" },
      { id: "dashboard", label: "RSVP Dashboard", href: "dashboard.html" },
      { id: "faq", label: "FAQ", href: "faq.html" },
      { id: "contact", label: "Contact", href: "contact.html" }
    ];

    var promoEl = document.getElementById("sitePromoMount");
    if (promoEl) {
      promoEl.innerHTML =
        '<div class="promo-bar">' +
          '<div class="promo-inner">' +
            '<span class="promo-gold">&#10022; Wedding Season Special:</span>' +
            '<span>3-in-1 Royal Bundle (Website + 30s Video + 3-Page A5 PDF) starting at &#8377;299 &bull; Use <strong>SHUBH50</strong> or <strong>FREE100</strong></span>' +
            '<a href="pricing.html">View Pricing &rarr;</a>' +
          '</div>' +
        '</div>';
    }

    var headerEl = document.getElementById("siteHeaderMount");
    if (headerEl) {
      var linksHtml = navItems.map(function (item) {
        return '<a href="' + item.href + '" class="' + (item.id === activePage ? 'active' : '') + '">' + item.label + '</a>';
      }).join("");

      headerEl.innerHTML =
        '<header class="site-header">' +
          '<div class="nav-inner">' +
            '<a href="index.html" class="brand">' +
              '<div class="brand-icon">' +
                '<svg width="21" height="21" viewBox="0 0 32 32" fill="none">' +
                  '<path d="M16 5C14 9.5 12 13.5 12 17.5C12 20.5 13.8 23 16 24.5C18.2 23 20 20.5 20 17.5C20 13.5 18 9.5 16 5Z" fill="currentColor"/>' +
                  '<path d="M16 24.5C11.5 23.5 7.5 20.5 5 15.5C8.5 15.5 11.5 17 13.5 19.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
                  '<path d="M16 24.5C20.5 23.5 24.5 20.5 27 15.5C23.5 15.5 20.5 17 18.5 19.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
                  '<path d="M9 25.5C11.5 26.8 13.8 27 16 27C18.2 27 20.5 26.8 23 25.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
                '</svg>' +
              '</div>' +
              '<div><span class="brand-title">ShubhInvite</span><span class="brand-tag">Invites &amp; Wishes</span></div>' +
            '</a>' +
            '<nav class="nav-links">' + linksHtml + '</nav>' +
            '<div class="nav-actions">' +
              '<a href="invitation.html" class="btn btn-sm hide-mobile">Live Demo</a>' +
              '<a href="builder.html" class="btn btn-sm btn-maroon">Create Invite &rarr;</a>' +
              '<button type="button" class="menu-toggle" id="mobileMenuBtn" aria-label="Menu">&#9776;</button>' +
            '</div>' +
          '</div>' +
          '<div class="mobile-drawer" id="mobileDrawer">' +
            '<div class="mobile-drawer-grid">' + linksHtml + '<a href="invitation.html">Live Guest Demo</a></div>' +
            '<a href="builder.html" class="btn btn-maroon" style="width:100%;">Create Free Invitation &rarr;</a>' +
          '</div>' +
        '</header>';

      var mBtn = document.getElementById("mobileMenuBtn");
      var drawer = document.getElementById("mobileDrawer");
      if (mBtn && drawer) {
        mBtn.addEventListener("click", function () {
          drawer.classList.toggle("open");
        });
      }
    }

    var footerEl = document.getElementById("siteFooterMount");
    if (footerEl) {
      footerEl.innerHTML =
        '<footer class="site-footer">' +
          '<div class="container">' +
            '<div class="footer-grid">' +
              '<div class="footer-col">' +
                '<div style="font-family:\'Cormorant Garamond\',serif; font-size:28px; font-weight:700; color:#E7CA84; margin-bottom:8px;">ShubhInvite</div>' +
                '<p style="font-size:13.5px; line-height:1.65; max-width:340px; margin:0 0 14px;">Luxury Indian digital wedding invitations — website, 30s WhatsApp video, HD photo card, and 3-page A5 PDF crafted in minutes.</p>' +
                '<a href="builder.html" class="btn btn-sm btn-gold" style="display:inline-flex;">Open Live Studio &rarr;</a>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Quick Links</h4>' +
                '<a href="index.html">Home</a>' +
                '<a href="templates.html">50 Wedding Themes</a>' +
                '<a href="builder.html">Invitation &amp; PDF Studio</a>' +
                '<a href="how-it-works.html">How It Works</a>' +
                '<a href="pricing.html">Pricing &amp; Plans</a>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Popular Themes</h4>' +
                '<a href="invitation.html?theme=01-navy-gold-mandala">Royal Navy Gold Mandala</a>' +
                '<a href="invitation.html?theme=02-obsidian-vintage-foil">Obsidian Rose-Gold Foil</a>' +
                '<a href="invitation.html?theme=03-udaipur-palace-peacock">Udaipur Palace &amp; Peacocks</a>' +
                '<a href="invitation.html?theme=04-enchanted-watercolor-meadow">Enchanted Watercolor Meadow</a>' +
                '<a href="invitation.html?theme=05-fairylight-peach-arch">Fairy-Light Peach Arch</a>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Host &amp; Support</h4>' +
                '<a href="dashboard.html">RSVP &amp; Wishes Dashboard</a>' +
                '<a href="faq.html">FAQ &amp; Guides</a>' +
                '<a href="contact.html">Contact &amp; WhatsApp Support</a>' +
                '<a href="contact.html#legal">Privacy, Terms &amp; Refunds</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-bottom">' +
              '<span>&copy; 2026 ShubhInvite. Designed &amp; built for Indian weddings.</span>' +
              '<span>Website + 30s Video + 3-Page A5 PDF + RSVP Tracking</span>' +
            '</div>' +
          '</div>' +
        '</footer>';
    }
  }
};
