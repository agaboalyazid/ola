(() => {
  const $ = (id) => document.getElementById(id);
  const STORE_KEY = "olaa-cart";
  const STATUS = { available: "متاح", reserved: "محجوز", sold: "تم البيع" };

  const byId = new Map(ARTWORKS.map((a) => [a.id, a]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const money = (n) => `${n.toLocaleString("en-US")} ج.م`;
  const priceText = (a) => (a.price === null ? "السعر عند الطلب" : money(a.price));
  const details = (a) => [a.medium, a.size].filter(Boolean).join(" · ");

  // كل لوحة قطعة واحدة، فالسلة قائمة ids من غير كميات.
  let cart = loadCart();

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      return Array.isArray(saved)
        ? [...new Set(saved)].filter((id) => byId.get(id)?.status === "available")
        : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(cart));
    } catch {
      // التخزين مقفول: السلة تفضل شغالة لحد ما الصفحة تتقفل
    }
  }

  const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  function actionsHtml(a) {
    const question = `أهلاً علا، عندي سؤال عن لوحة «${a.title}» (${details(a)})`;
    return `<button type="button" class="add-btn" data-add="${esc(a.id)}"></button>
      <a class="ask-link" href="${esc(waLink(question))}" target="_blank" rel="noopener">اسألوا عن اللوحة دي</a>`;
  }

  function refreshButtons() {
    document.querySelectorAll("[data-add]").forEach((btn) => {
      const art = byId.get(btn.dataset.add);
      const inCart = cart.includes(art.id);
      btn.disabled = art.status !== "available";
      btn.classList.toggle("in-cart", inCart);
      btn.textContent = btn.disabled ? STATUS[art.status] : inCart ? "في السلة ✓ افتحوا السلة" : "ضيفوها للسلة";
    });
  }

  function renderStore() {
    $("storeGrid").innerHTML = ARTWORKS.map((a) => `
      <article class="piece${a.shape === "landscape" ? " wide" : ""}">
        <button type="button" class="canvas" data-view="${esc(a.id)}" aria-label="عرض لوحة ${esc(a.title)}">
          <img src="images/${esc(a.image)}-thumb.jpg" alt="${esc(a.alt)}" loading="lazy">
          <span class="stamp ${esc(a.status)}">${STATUS[a.status]}</span>
        </button>
        <div class="placard">
          <h3>${esc(a.title)}</h3>
          <p class="meta"><span>${esc(details(a))}</span><span class="price">${priceText(a)}</span></p>
          ${actionsHtml(a)}
        </div>
      </article>`).join("");
  }

  function totalText(items) {
    const known = items.filter((a) => a.price !== null);
    if (!known.length) return "يتحدد عبر واتساب";
    const sum = money(known.reduce((t, a) => t + a.price, 0));
    return known.length === items.length ? sum : `${sum} + لوحات سعرها عند الطلب`;
  }

  function renderCart() {
    const items = cart.map((id) => byId.get(id));
    $("cartCount").textContent = items.length;
    $("cartItems").innerHTML = items.length
      ? items.map((a) => `
        <div class="cart-item">
          <img src="images/${esc(a.image)}-thumb.jpg" alt="">
          <div><h3>${esc(a.title)}</h3><p>${esc(details(a))}<br>${priceText(a)}</p></div>
          <button type="button" class="remove-btn" data-remove="${esc(a.id)}" aria-label="حذف ${esc(a.title)} من السلة">حذف</button>
        </div>`).join("")
      : `<p class="cart-empty">السلة فاضية. اختاروا لوحة من المعرض وضيفوها هنا.</p>`;
    $("cartForm").hidden = $("cartFoot").hidden = !items.length;
    $("cartTotal").textContent = totalText(items);
    refreshButtons();
  }

  function updateCart(next) {
    cart = next;
    saveCart();
    renderCart();
  }

  let viewed = 0;

  function showInViewer(index) {
    viewed = (index + ARTWORKS.length) % ARTWORKS.length;
    const a = ARTWORKS[viewed];
    $("viewerImg").src = `images/${a.image}.jpg`;
    $("viewerImg").alt = a.alt;
    $("viewerInfo").innerHTML = `
      <h2 id="viewerTitle">${esc(a.title)}</h2>
      <p>${esc(details(a))}</p>
      <p>لوحة ${viewed + 1} من ${ARTWORKS.length}</p>
      <p class="price">${priceText(a)}</p>
      ${actionsHtml(a)}`;
    refreshButtons();
  }

  function orderMessage(form) {
    const items = cart.map((id) => byId.get(id));
    const data = new FormData(form);
    const notes = data.get("notes").trim();
    return [
      "أهلاً علا، ده طلب من الموقع:",
      "",
      ...items.map((a, i) => `${i + 1}. ${a.title} (${details(a)}) - ${priceText(a)}`),
      "",
      `الإجمالي: ${totalText(items)}`,
      `الاسم: ${data.get("name").trim()}`,
      `العنوان: ${data.get("address").trim()}`,
      ...(notes ? [`ملاحظات: ${notes}`] : []),
    ].join("\n");
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-add],[data-view],[data-remove],[data-step],[data-close]");
    if (el?.dataset.add) {
      const id = el.dataset.add;
      if (cart.includes(id)) {
        $("viewer").close();
        $("cart").showModal();
      } else {
        updateCart([...cart, id]);
      }
    } else if (el?.dataset.view) {
      showInViewer(ARTWORKS.findIndex((a) => a.id === el.dataset.view));
      $("viewer").showModal();
    } else if (el?.dataset.step) {
      showInViewer(viewed + Number(el.dataset.step));
    } else if (el?.dataset.remove) {
      updateCart(cart.filter((id) => id !== el.dataset.remove));
    } else if (el) {
      el.closest("dialog").close();
    } else if (e.target.matches("dialog")) {
      // الضغط على الخلفية بيوصل للـ dialog نفسه، فلازم نتأكد إنه بره حدوده
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });

  // الموقع من اليمين للشمال، فالسهم الشمال هو اللوحة التالية
  $("viewer").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showInViewer(viewed + 1);
    if (e.key === "ArrowRight") showInViewer(viewed - 1);
  });

  $("cartOpen").addEventListener("click", () => $("cart").showModal());

  $("cartForm").addEventListener("submit", (e) => {
    e.preventDefault();
    window.open(waLink(orderMessage(e.target)), "_blank", "noopener");
  });

  const setMenu = (open) => {
    $("nav").classList.toggle("open", open);
    $("burger").setAttribute("aria-expanded", open);
  };
  $("burger").addEventListener("click", () => setMenu(!$("nav").classList.contains("open")));
  $("nav").addEventListener("click", () => setMenu(false));

  renderStore();
  renderCart();
})();
