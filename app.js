/* ==========================================================================
   Kim Long Phat Group — Interactive Catalog, Modals & Lead Conversion
   ========================================================================== */

(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "lourdes-hydrofix",
      name: "Máy tạo nước và khí giàu Hydro Lourdes Hydrofix (Superior Edition)",
      category: "desktop",
      categoryLabel: "Máy để bàn & Không gian",
      usage: "Gia đình • 2 trong 1 (Uống & Hít)",
      origin: "Nhật Bản",
      badge: "Chủ lực gia đình",
      price: "68.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-lourdes-hydrofix.jpg",
      description:
        "Máy tạo nước và khí giàu Hydro chuẩn Nhật Bản, vừa uống nước giàu Hydro vừa hít khí Hydro, phù hợp cho cả gia đình.",
      highlights: [
        "Tích hợp 2 tính năng trong 1 thiết bị: tạo nước uống giàu Hydro và hít khí Hydro tinh khiết.",
        "Sản xuất theo tiêu chuẩn Nhật Bản từ H2 Factory, thiết kế gọn sang trọng cho gian bếp hoặc phòng khách.",
        "Hỗ trợ chăm sóc sức khỏe chủ động và bổ sung Hydro mỗi ngày cho mọi thành viên."
      ]
    },
    {
      id: "kijazu",
      name: "Bình tạo nước giàu Hydro cầm tay Kijazu",
      category: "portable",
      categoryLabel: "Cầm tay & Phụ kiện",
      usage: "Cá nhân • Di chuyển linh hoạt",
      origin: "Nhật Bản",
      badge: "Tiện lợi mang đi",
      price: "15.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-kijazu.png",
      description:
        "Bình tạo nước giàu Hydro cầm tay, nhỏ gọn, mang đi làm, đi học hay đi tập đều tiện.",
      highlights: [
        "Kiểu dáng nhỏ gọn, hiện đại, dễ dàng bỏ túi xách hoặc balo khi đi làm, đi học hay luyện tập thể thao.",
        "Tạo nước giàu Hydro nhanh chóng chỉ với một chạm, hỗ trợ bù nước chủ động mọi lúc.",
        "Nhập khẩu chính hãng từ Nhật Bản, hướng dẫn sử dụng và bảo hành minh bạch."
      ]
    },
    {
      id: "h2ji1",
      name: "Máy hít khí Hydro H2JI1",
      category: "commercial",
      categoryLabel: "Công suất lớn",
      usage: "Gia đình & Cơ sở chăm sóc sức khỏe",
      origin: "Nhật Bản",
      badge: "Công suất lớn",
      price: "858.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-h2ji1.png",
      description:
        "Máy hít khí Hydro công suất lớn, hít qua ống thở, phù hợp cho gia đình và cơ sở chăm sóc sức khỏe.",
      highlights: [
        "Công suất tạo khí Hydro ổn định, lưu lượng lớn qua ống thở chuyên dụng.",
        "Phù hợp trang bị tại gia đình có nhu cầu sử dụng thường xuyên hoặc các trung tâm, cơ sở chăm sóc sức khỏe.",
        "Hỗ trợ thư giãn, phục hồi thể trạng và nâng cao chất lượng nghỉ ngơi."
      ]
    },
    {
      id: "days",
      name: "Máy nạp khí Hydro Days",
      category: "desktop",
      categoryLabel: "Máy để bàn & Không gian",
      usage: "Không dùng điện • Không lắp đặt",
      origin: "Nhật Bản",
      badge: "Không cần điện",
      price: "138.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-days.png",
      description:
        "Máy nạp khí Hydro vào chai nước, dùng được nhiều lần, không cần lắp đặt, không cần điện.",
      highlights: [
        "Vận hành hoàn toàn không cần nguồn điện và không cần lắp đặt đường nước phức tạp.",
        "Nạp trực tiếp khí Hydro vào chai nước, sử dụng linh hoạt nhiều lần tại nhà hoặc văn phòng.",
        "Thiết kế cơ khí chính xác chuẩn Nhật Bản, bền bỉ và dễ thao tác."
      ]
    },
    {
      id: "flair",
      name: "Máy tạo khí Hydro FLAIR",
      category: "desktop",
      categoryLabel: "Máy để bàn & Không gian",
      usage: "Không gian sống & Làm việc",
      origin: "Nhật Bản",
      badge: "Khuếch tán không gian",
      price: "69.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-flair.png",
      description:
        "Máy tạo khí Hydro khuếch tán trong phòng, vừa tạo khí Hydro vừa khuếch tán tinh dầu, dùng cho không gian sống và làm việc.",
      highlights: [
        "Khuếch tán luồng khí Hydro êm ái trong không gian phòng mà không cần đeo ống thở.",
        "Kết hợp khuếch tán tinh dầu dịu nhẹ, mang lại cảm giác thư thái khi làm việc hoặc nghỉ ngơi.",
        "Thiết kế tinh giản chuẩn Nhật Bản, hài hòa với phòng ngủ, phòng khách và phòng làm việc."
      ]
    },
    {
      id: "flair-mini",
      name: "Máy tạo khí Hydro FLAIR Mini",
      category: "portable",
      categoryLabel: "Cầm tay & Phụ kiện",
      usage: "Dùng pin • Cá nhân di động",
      origin: "Nhật Bản",
      badge: "Dùng pin nhỏ gọn",
      price: "46.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-flair-mini.png",
      description:
        "Máy tạo khí Hydro nhỏ gọn, dùng pin, mang theo bên người rất tiện.",
      highlights: [
        "Kích thước siêu gọn nhẹ và dùng pin sạc, dễ dàng đặt trên bàn làm việc, ô tô hoặc mang đi công tác.",
        "Thư giãn nhẹ nhàng với luồng khí Hydro cá nhân mọi lúc mọi nơi.",
        "Thao tác đơn giản, bảo hành chính hãng và hỗ trợ kỹ thuật trọn đời từ Kim Long Phát."
      ]
    },
    {
      id: "spahare-ex",
      name: "Thiết bị tạo Hydro để tắm SPAHARE EX",
      category: "desktop",
      categoryLabel: "Máy để bàn & Không gian",
      usage: "Bồn tắm gia đình • Thư giãn",
      origin: "Nhật Bản",
      badge: "Trải nghiệm Spa tại nhà",
      price: "46.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-spahare-ex.png",
      description:
        "Thiết bị tạo Hydro thả nổi trong bồn tắm, dùng khoảng 20 phút mỗi lần, cho trải nghiệm tắm thư giãn.",
      highlights: [
        "Thả nổi trực tiếp vào bồn tắm gia đình mà không cần cải tạo hay lắp đặt hệ thống ống dẫn.",
        "Mỗi chu trình khoảng 20 phút tạo làn nước tắm giàu Hydro nhẹ nhàng, hỗ trợ thư giãn cuối ngày.",
        "Chống nước an toàn chuẩn Nhật Bản, dễ vệ sinh và bảo quản sau khi sử dụng."
      ]
    },
    {
      id: "h2jv3",
      name: "Trạm cấp nước Hydro H2JV3",
      category: "commercial",
      categoryLabel: "Công suất lớn",
      usage: "Văn phòng • Nơi đông người dùng",
      origin: "Nhật Bản",
      badge: "Cấp nước nhanh",
      price: "959.000.000 đ",
      isContactPrice: false,
      image: "assets/images/prod-h2jv3.png",
      description:
        "Trạm cấp nước Hydro công suất lớn, lấy nước nhanh, phù hợp nơi đông người dùng.",
      highlights: [
        "Tốc độ lấy nước giàu Hydro nhanh và ổn định, đáp ứng lưu lượng sử dụng cao.",
        "Lý tưởng cho doanh nghiệp, phòng tập, spa, khách sạn hoặc cơ sở chăm sóc sức khỏe.",
        "Kim Long Phát hỗ trợ khảo sát, lắp đặt và bảo trì kỹ thuật trọn đời."
      ]
    },
    {
      id: "anysui",
      name: "Bộ tạo khí Hydro Anysui",
      category: "portable",
      categoryLabel: "Cầm tay & Phụ kiện",
      usage: "Không dùng điện • Dùng cho 1 chai nước",
      origin: "Nhật Bản",
      badge: "Tiết kiệm • Di động",
      price: "410.000 đ/hộp",
      isContactPrice: false,
      image: "assets/images/prod-anysui.png",
      description:
        "Bộ tạo khí Hydro nhỏ gọn, không dùng điện, dùng cho một chai nước, tiện mang đi.",
      highlights: [
        "Giải pháp trải nghiệm nước giàu Hydro chi phí tiết kiệm, không phụ thuộc nguồn điện.",
        "Dùng nhanh cho một chai nước uống hằng ngày khi đi du lịch, công tác hoặc dã ngoại.",
        "Nhỏ gọn, dễ mang theo và bảo quản."
      ]
    },
    {
      id: "vision-water",
      name: "Máy lọc tổng đầu nguồn Vision Water",
      category: "filtration",
      categoryLabel: "Lọc nước đầu nguồn & Gầm bếp",
      usage: "Lọc nước sinh hoạt toàn gia đình",
      origin: "Châu Âu",
      badge: "Chuẩn Châu Âu",
      price: "Liên hệ báo giá",
      isContactPrice: true,
      image: "assets/images/prod-vision-water.png",
      description:
        "Máy lọc tổng đầu nguồn từ châu Âu, lọc nước cho cả gia đình, dùng cho sinh hoạt hằng ngày.",
      highlights: [
        "Giải pháp xử lý nguồn nước tổng đầu nguồn chuẩn Châu Âu cho nhà phố, biệt thự và căn hộ.",
        "Cung cấp nguồn nước sạch cho toàn bộ sinh hoạt hằng ngày của cả gia đình.",
        "Đội ngũ kỹ thuật Kim Long Phát khảo sát tận nơi và tư vấn cấu hình phù hợp."
      ]
    },
    {
      id: "torayvino",
      name: "Máy lọc nước để gầm Torayvino",
      category: "filtration",
      categoryLabel: "Lọc nước đầu nguồn & Gầm bếp",
      usage: "Gầm bếp • Uống trực tiếp tại vòi",
      origin: "Nhật Bản",
      badge: "Gọn nhẹ gầm bếp",
      price: "Liên hệ báo giá",
      isContactPrice: true,
      image: "assets/images/prod-torayvino.png",
      description:
        "Máy lọc nước để gầm bếp từ Nhật Bản, lọc nước uống ngay tại vòi.",
      highlights: [
        "Lắp đặt gọn gàng dưới gầm tủ bếp, tối ưu không gian cho căn hộ và bếp hiện đại.",
        "Công nghệ lọc Nhật Bản cho phép lấy nước uống trực tiếp ngay tại vòi.",
        "Thay lõi nhanh chóng, có đội ngũ kỹ thuật nhắc lịch và hỗ trợ định kỳ."
      ]
    }
  ];

  // State
  let activeFilter = "all";
  let activeConsultSource = "Tư vấn chung";

  // DOM References
  const siteHeader = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const productsGrid = document.getElementById("products-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productSelects = document.querySelectorAll("[data-product-select]");

  const consultModal = document.getElementById("consult-modal");
  const quickViewModal = document.getElementById("quick-view-modal");
  const qvContent = document.getElementById("qv-content");

  const inlineForm = document.getElementById("inline-consult-form");
  const inlineSuccess = document.getElementById("inline-form-success");
  const inlineSuccessText = document.getElementById("inline-success-text");

  const modalForm = document.getElementById("modal-consult-form");
  const modalSuccess = document.getElementById("modal-form-success");
  const modalSuccessText = document.getElementById("modal-success-text");

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  const handleScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const toggleMobileDrawer = (forceOpen) => {
    if (!mobileDrawer || !mobileMenuBtn) return;
    const isOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : !mobileDrawer.classList.contains("is-open");
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("modal-open", isOpen);
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileDrawer());
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer || e.target.closest("a, button")) {
        toggleMobileDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Render Products & Category Filter
     ------------------------------------------------------------------------ */
  const createProductCardHTML = (product) => {
    const priceClass = product.isContactPrice
      ? "product-price product-price--contact"
      : "product-price";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            width="800"
            height="600"
          />
          <div class="product-badges">
            <span class="badge badge--origin">${product.origin}</span>
            <span class="badge badge--highlight">${product.badge}</span>
          </div>
        </div>
        <div class="product-body">
          <span class="product-usage">${product.usage}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-price-row">
            <span class="product-price-label">Giá niêm yết</span>
            <span class="${priceClass}">${product.price}</span>
          </div>
          <div class="product-actions">
            <button
              type="button"
              class="btn btn--primary btn--sm"
              data-open-consult="${product.name}"
              data-product-name="${product.name}"
            >
              Nhận tư vấn
            </button>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-quick-view="${product.id}"
            >
              Chi tiết
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const renderProducts = (filterKey) => {
    if (!productsGrid) return;
    const items =
      filterKey === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === filterKey);

    productsGrid.innerHTML = items.map(createProductCardHTML).join("");
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.getAttribute("data-filter") || "all";
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProducts(activeFilter);
    });
  });

  // Populate Product Dropdowns
  const populateProductSelects = () => {
    const optionsHTML = [
      '<option value="Cần chuyên viên tư vấn chọn máy phù hợp">Cần chuyên viên tư vấn chọn máy phù hợp</option>',
      ...PRODUCTS.map(
        (p) => `<option value="${p.name}">${p.name} (${p.price})</option>`
      )
    ].join("");

    productSelects.forEach((select) => {
      select.innerHTML = optionsHTML;
    });
  };

  /* ------------------------------------------------------------------------
     Modals: Consultation & Product Quick-View
     ------------------------------------------------------------------------ */
  const closeAllModals = () => {
    [consultModal, quickViewModal].forEach((modal) => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
    if (!mobileDrawer || !mobileDrawer.classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
  };

  const openConsultModal = (productOrContext) => {
    closeAllModals();
    if (!consultModal) return;

    activeConsultSource = productOrContext || "Tư vấn chung";

    // Reset success view if previously submitted
    if (modalForm && modalSuccess) {
      modalForm.style.display = "block";
      modalSuccess.classList.remove("is-visible");
    }

    const modalSelect = document.getElementById("modal-product");
    if (modalSelect) {
      const matched = PRODUCTS.find((p) => p.name === productOrContext);
      modalSelect.value = matched
        ? matched.name
        : "Cần chuyên viên tư vấn chọn máy phù hợp";
    }

    consultModal.classList.add("is-open");
    consultModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const nameInput = document.getElementById("modal-name");
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 120);
    }
  };

  const openQuickView = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !quickViewModal || !qvContent) return;

    closeAllModals();

    const priceClass = product.isContactPrice
      ? "product-price product-price--contact"
      : "product-price";

    qvContent.innerHTML = `
      <div class="qv-layout">
        <div class="qv-image">
          <img src="${product.image}" alt="${product.name}" width="800" height="600" />
        </div>
        <div>
          <div class="qv-meta">
            <span class="badge badge--origin">${product.origin}</span>
            <span class="badge badge--highlight">${product.categoryLabel}</span>
          </div>
          <h3 class="qv-title" id="qv-title">${product.name}</h3>
          <p class="qv-desc">${product.description}</p>
          <ul class="qv-highlights">
            ${product.highlights
              .map(
                (item) => `
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
                <span>${item}</span>
              </li>`
              )
              .join("")}
          </ul>
          <div class="qv-price-box">
            <span class="product-price-label">Giá niêm yết chính hãng</span>
            <span class="${priceClass}">${product.price}</span>
          </div>
          <div class="qv-actions">
            <button
              type="button"
              class="btn btn--primary"
              data-open-consult="${product.name}"
            >
              Nhận tư vấn sản phẩm này
            </button>
            <a
              href="https://zalo.me/0888214839"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--secondary"
            >
              Hỏi qua Zalo
            </a>
          </div>
        </div>
      </div>
    `;

    quickViewModal.classList.add("is-open");
    quickViewModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  // Delegated click handlers for dynamic buttons
  document.addEventListener("click", (e) => {
    const consultBtn = e.target.closest("[data-open-consult]");
    if (consultBtn) {
      const targetProduct = consultBtn.getAttribute("data-open-consult");
      openConsultModal(targetProduct);
      return;
    }

    const qvBtn = e.target.closest("[data-quick-view]");
    if (qvBtn) {
      const productId = qvBtn.getAttribute("data-quick-view");
      openQuickView(productId);
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeAllModals();
      return;
    }

    if (e.target === consultModal || e.target === quickViewModal) {
      closeAllModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      toggleMobileDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     Form Validation & Lead Confirmation
     ------------------------------------------------------------------------ */
  const normalizePhone = (raw) => raw.replace(/[\s.\-()]/g, "");

  const isValidVietnamesePhone = (raw) => {
    const cleaned = normalizePhone(raw);
    return /^(0|\+84|84)(3|5|7|8|9)[0-9]{8}$/.test(cleaned);
  };

  const setFieldError = (inputEl, hasError) => {
    if (!inputEl) return;
    inputEl.classList.toggle("is-invalid", hasError);
    const errorEl = document.querySelector(`[data-error-for="${inputEl.id}"]`);
    if (errorEl) {
      errorEl.classList.toggle("is-visible", hasError);
    }
  };

  const attachConsultForm = (formEl, successBoxEl, successTextEl, sourceTag) => {
    if (!formEl || !successBoxEl || !successTextEl) return;

    const nameInput = formEl.querySelector('input[name="name"]');
    const phoneInput = formEl.querySelector('input[name="phone"]');
    const productSelect = formEl.querySelector('select[name="product"]');

    [nameInput, phoneInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => setFieldError(input, false));
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = (nameInput?.value || "").trim();
      const phoneVal = (phoneInput?.value || "").trim();
      const selectedProduct =
        productSelect?.value || "Cần chuyên viên tư vấn chọn máy phù hợp";

      const nameInvalid = nameVal.length < 2;
      const phoneInvalid = !isValidVietnamesePhone(phoneVal);

      setFieldError(nameInput, nameInvalid);
      setFieldError(phoneInput, phoneInvalid);

      if (nameInvalid || phoneInvalid) {
        (nameInvalid ? nameInput : phoneInput)?.focus();
        return;
      }

      successTextEl.innerHTML = `Cảm ơn anh/chị <strong>${escapeHTML(
        nameVal
      )}</strong> (${escapeHTML(
        phoneVal
      )}). Chuyên viên Kim Long Phát sẽ liên hệ tư vấn về <strong>${escapeHTML(
        selectedProduct
      )}</strong> trong thời gian sớm nhất.`;

      formEl.style.display = "none";
      successBoxEl.classList.add("is-visible");

      // Persist latest lead summary in sessionStorage for UX continuity
      try {
        sessionStorage.setItem(
          "klp_last_lead",
          JSON.stringify({
            name: nameVal,
            phone: phoneVal,
            product: selectedProduct,
            source: sourceTag === "modal" ? activeConsultSource : "inline-form",
            timestamp: new Date().toISOString()
          })
        );
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
  };

  const escapeHTML = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  document.querySelectorAll("[data-reset-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (inlineForm && inlineSuccess) {
        inlineForm.reset();
        inlineForm.style.display = "block";
        inlineSuccess.classList.remove("is-visible");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const initScrollReveal = () => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  };

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  renderProducts("all");
  populateProductSelects();
  attachConsultForm(inlineForm, inlineSuccess, inlineSuccessText, "inline");
  attachConsultForm(modalForm, modalSuccess, modalSuccessText, "modal");
  initScrollReveal();
})();
