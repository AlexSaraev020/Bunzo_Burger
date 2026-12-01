/* Bunzo — board, plate view, tower builder, artwork gallery, combo bag, counter search.
   Names, prices and listings are invented sample content; swap ITEMS/COMBOS/STORES for real data. */
(() => {
  "use strict";

  /* the reveal animation only hides content when this script really runs, so a script
     failure shows the whole page instead of leaving it transparent */
  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* wired first on purpose: if a later feature throws, the page is already visible */
  document.querySelectorAll("section").forEach((section) => {
    section.querySelectorAll(".reveal").forEach((node, i) => { node.dataset.stagger = String(Math.min(i * 40, 200)); });
  });
  document.querySelectorAll(".cutaway li").forEach((li, i) => { li.style.setProperty("--i", String(i)); });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target;
        node.style.transitionDelay = reduceMotion ? "0ms" : (node.dataset.stagger || "0") + "ms";
        node.classList.add("in");
        revealObserver.unobserve(node);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

    const navLinks = document.querySelectorAll(".bar-nav a");
    const byHash = new Map();
    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) byHash.set(target, link);
    });
    const sectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const link = byHash.get(entry.target);
        if (!link || !entry.isIntersecting) continue;
        navLinks.forEach((l) => l.classList.remove("is-current"));
        link.classList.add("is-current");
      }
    }, { rootMargin: "-40% 0px -55% 0px" });
    byHash.forEach((_link, target) => sectionObserver.observe(target));
  } else {
    document.querySelectorAll(".reveal").forEach((node) => node.classList.add("in"));
  }

  const ITEMS = [
    { id: "tower", cat: "burgers", name: "The Bunzo Tower", group: "Burgers",
      desc: "Five beef patties, molten cheddar, pickles, red onion, fire sauce, sesame bun.",
      tags: ["Signature", "Beef"], allergens: ["Gluten", "Dairy", "Soy", "Egg"],
      price: 9.40, img: "assets/burger.webp", w: 1196, h: 1400,
      alt: "The Bunzo Tower burger: stacked beef patties, cheddar, tomato, onion, pickles and lettuce held on a skewer" },
    { id: "bucket", cat: "chicken", name: "Bucket of Eight", group: "Chicken",
      desc: "Eight pieces in a cracked-pepper crust, hot honey under the lid, two dips.",
      tags: ["Sharing"], allergens: ["Gluten", "Wheat"],
      price: 12.90, img: "assets/bucket.webp", w: 1046, h: 1400,
      alt: "Bunzo bucket filled with eight pieces of fried chicken, branded with the Bunzo wordmark" },
    { id: "strips", cat: "chicken", name: "Gold Strips", group: "Chicken",
      desc: "Crisp strips on kraft paper with two steel dip cups, lemon and a bag of fries.",
      tags: ["Sharing", "Dips"], allergens: ["Gluten", "Egg"],
      price: 6.40, img: "assets/strips.webp", w: 1198, h: 1400,
      alt: "Pile of golden chicken strips on kraft paper with a bag of fries, two sauce cups and lemon wedges" },
    { id: "fries", cat: "sides", name: "Salt & Pepper Fries", group: "Sides",
      desc: "Thick-cut, salted at the pass, dusted with pepper, served in a paper tray.",
      tags: ["Veggie"], allergens: ["None declared"],
      price: 3.20, img: "assets/fries.webp", w: 1198, h: 1400,
      alt: "Salt and pepper fries in a paper tray with a dollop of ketchup" },
    { id: "cola", cat: "drinks", name: "Midnight Cola", group: "Drinks",
      desc: "Stone-cold, over ice, lime wedge on the rim, striped straw.",
      tags: ["Cold"], allergens: ["None declared"],
      price: 2.60, img: "assets/fries.webp", w: 1198, h: 1400,
      alt: "Tall glass of cola with ice, a lime wedge and a red striped straw" },
    { id: "wrap", cat: "wraps", name: "Sunburst Wrap", group: "Wraps",
      desc: "Griddled beef, chilli rice, black beans, sweetcorn, guacamole, lime. Three taquitos alongside.",
      tags: ["Spicy", "Beef"], allergens: ["Gluten", "Dairy"],
      price: 7.80, img: "assets/burrito.webp", w: 1198, h: 1400,
      alt: "Sunburst wrap cut open to show beef, rice, black beans, corn, guacamole and salsa, with three taquitos and a dip cup" },
    { id: "pie", cat: "sweets", name: "Salted Apple Pie", group: "Sweets",
      desc: "Lattice crust, caramelised apples, cinnamon, salt across the top.",
      tags: ["Sweet", "Baked"], allergens: ["Gluten", "Dairy"],
      price: 3.40, img: "assets/applepie.webp", w: 1046, h: 1400,
      alt: "Slice of salted apple pie with lattice crust and caramel, on kraft paper with a fork" },
    { id: "flurry", cat: "sweets", name: "Midnight Flurry", group: "Sweets",
      desc: "Vanilla soft-serve swirled with chocolate sauce, cookie pieces and candy.",
      tags: ["Sweet"], allergens: ["Dairy", "Gluten", "Soy"],
      price: 4.20, img: "assets/flurry.webp", w: 1046, h: 1400,
      alt: "Midnight Flurry in a clear cup with dome lid, chocolate sauce, cookie pieces, candy and a striped straw" }
  ];

  const COMBOS = {
    bucket:     { id: "bucket",    name: "Bucket of Eight", price: 12.90 },
    wrap:       { id: "wrap",      name: "Sunburst Wrap",   price: 7.80 },
    towerDeal:  { id: "towerDeal", name: "Deal 01 — Tower, fries, cola", price: 13.90, was: 15.20 },
    sweetDeal:  { id: "sweetDeal", name: "Deal 02 — Pie + flurry",       price: 6.20,  was: 7.60 },
    wrapDeal:   { id: "wrapDeal",  name: "Deal 03 — Two sunburst wraps", price: 14.40, was: 15.60 }
  };

  /* the sauce you pick is both the page accent and an order line, priced from $2.00 */
  const SAUCES = {
    sauce:   { label: "House fire sauce",    price: 2.00, color: "#F49B12" },
    cheddar: { label: "Molten cheddar",      price: 2.60, color: "#E9BC4E" },
    pickle:  { label: "Pickle sauce",        price: 2.00, color: "#79A63C" },
    ketchup: { label: "Tomato ketchup",      price: 2.20, color: "#B93527" }
  };

  const STORES = [
    { name: "Bunzo — Old Market", meta: "Sample · counter + terrace · 11:00–01:00", keys: "old market riverside city centre" },
    { name: "Bunzo — North Gate", meta: "Sample · drive-through · 11:00–02:00", keys: "north gate drive through" },
    { name: "Bunzo — Harbour Kiosk", meta: "Sample · walk-up only · 12:00–23:00", keys: "harbour kiosk waterfront" }
  ];

  const BUILD = {
    base: 4.20, patty: 1.70, maxPatties: 5, minPatties: 1,
    cheese: { double: { label: "double cheddar", price: 2.40 }, single: { label: "single cheddar", price: 1.20 }, none: { label: "no cheese", price: 0 } },
    sauce: { fire: { label: "fire sauce", price: 0.60 }, honey: { label: "hot honey", price: 0.60 }, smoky: { label: "smoky mayo", price: 0.60 } },
    extras: { pickles: { label: "pickles", price: 0.70 }, onion: { label: "red onion", price: 0.70 } }
  };
  // the house build is also the form's default, so "Start over" has something to go back to
  const HOUSE_BUILD = { patties: 3, cheese: "double", sauce: "fire", extras: ["pickles", "onion"] };

  /* the whole preview is composed from this one config: the sprite file, its art size, the width it
     draws at against the burger, the rise it gives the layer above it (step, in art pixels — smaller
     than the art height, so every layer overlaps the one under it), dy = how far this layer slides
     down on its own without moving anything above it, dyLast = the same nudge but only for the top
     patty of the stack, and its fixed shift + tilt */
  const LAYER_ART = {
    "bun-top":    { src: "assets/layers/bun-top.webp",    px: [820, 332], w: 0.97, step: 0,   dy: -20, dx: -6,  rot: -1.6 },
    "sauce":      { src: "assets/layers/sauce.webp",      px: [868, 478], w: 0.92, step: 182, dy: -10, dx: -2,  rot: 2.4 },
    "pickles":    { src: "assets/layers/pickles.webp",    px: [861, 402], w: 1.02, step: 92,  dy: 0,   dx: -14, rot: -2.6 },
    "onion":      { src: "assets/layers/onion.webp",      px: [859, 403], w: 1.02, step: 62,  dy: 10,  dx: 13,  rot: 2.2 },
    "lettuce":    { src: "assets/layers/lettuce.webp",    px: [868, 483], w: 1.03, step: 112, dy: 0,   dx: -8,  rot: -1.4 },
    "tomato":     { src: "assets/layers/tomato.webp",     px: [855, 404], w: 1.01, step: 110, dy: 0,   dx: 9,   rot: 1.8 },
    "cheddar":    { src: "assets/layers/cheddar.webp",    px: [851, 456], w: 0.99, step: 84,  dy: -34, dx: -2,  rot: -2.2 },
    "patty":      { src: "assets/layers/patty.webp",      px: [800, 378], w: 0.93, step: 96,  dy: 0, dyLast: -14, dx: 0, rot: 0.8 },
    "bun-bottom": { src: "assets/layers/bun-bottom.webp", px: [823, 347], w: 1.01, step: 112, dy: 0,   dx: 0,   rot: 0 }
  };

  // hot honey and smoky mayo pour from the same sauce art, re-coloured until their own sprites exist
  const SAUCE_LOOK = { fire: "none", honey: "sepia(.5) saturate(2.6) hue-rotate(-16deg) brightness(1.3)", smoky: "saturate(.14) brightness(1.85) hue-rotate(-8deg)" };
  const LAYER_NAME = { "bun-top": "Sesame bun", "bun-bottom": "Bottom bun", lettuce: "Lettuce", tomato: "Tomato", cheddar: "Cheddar", patty: "Beef patty", pickles: "Pickles", onion: "Red onion" };

  const $ = (sel) => document.querySelector(sel);
  const money = (n) => "$" + n.toFixed(2);
  const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };
  const svgIcon = (d) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "od-icon"); svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6"); svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("aria-hidden", "true");
    d.forEach((path) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", path); svg.appendChild(p); });
    return svg;
  };

  /* storage is a nicety, not a dependency */
  const store = {
    get(key) { try { return window.localStorage.getItem(key); } catch (err) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (err) { /* preview blocked it; state stays in memory */ } }
  };

  const state = {
    filter: "all", query: "", stageId: "tower", dialogId: null, cart: [], galleryIndex: 0,
    build: { patties: HOUSE_BUILD.patties, cheese: HOUSE_BUILD.cheese, sauce: HOUSE_BUILD.sauce, extras: HOUSE_BUILD.extras.slice() }
  };

  const itemById = (id) => ITEMS.find((i) => i.id === id) || null;
  const GALLERY = [];
  ITEMS.forEach((item) => { if (!GALLERY.some((g) => g.img === item.img)) GALLERY.push(item); });

  /* ── toast ─────────────────────────────────────────────────────────── */
  const toastEl = $("#toast");
  let toastTimer = 0;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-on"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-on");
      setTimeout(() => { toastEl.hidden = true; }, 320);
    }, 1900);
  }

  /* ── combo bag ─────────────────────────────────────────────────────── */
  const cartList = $("#cartList");
  const cartEmpty = $("#cartEmpty");
  const cartTotal = $("#cartTotal");
  const cartCount = $("#cartCount");
  const cartDone = $("#cartDone");
  const cartFoot = $(".sheet-foot");
  const cartSave = $("#cartSave");
  const cartSaveAmount = $("#cartSaveAmount");
  const cartRestored = $("#cartRestored");
  const bag = $("#cartOpen");

  const cartSubtotal = () => state.cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const cartSaving = () => state.cart.reduce((sum, line) => sum + (line.was ? (line.was - line.price) * line.qty : 0), 0);

  function renderCart() {
    cartList.textContent = "";
    for (const line of state.cart) {
      const li = el("li");

      if (line.chip) {
        /* a sauce line has no photograph of its own — the colour is the thing */
        const chip = el("span", "cart-chip");
        chip.style.setProperty("--c", line.chip);
        chip.setAttribute("aria-hidden", "true");
        li.append(chip);
      } else {
        const thumb = el("img", "cart-thumb");
        thumb.src = line.img; thumb.width = 96; thumb.height = 96;
        thumb.alt = ""; thumb.loading = "lazy"; thumb.decoding = "async";
        li.append(thumb);
      }

      const name = el("span", "cart-name");
      name.textContent = line.name;

      const qty = el("span", "cart-qty od-nowrap");
      qty.textContent = "×" + line.qty;
      const dec = el("button", "qty-btn");
      dec.type = "button"; dec.dataset.dec = line.id; dec.textContent = "−";
      dec.setAttribute("aria-label", "One fewer " + line.name);
      const inc = el("button", "qty-btn");
      inc.type = "button"; inc.dataset.inc = line.id; inc.textContent = "+";
      inc.setAttribute("aria-label", "One more " + line.name);
      const qtyBox = el("span", "qty");
      qtyBox.append(dec, qty, inc);

      const price = el("span", "cart-price od-nowrap");
      price.textContent = money(line.price * line.qty);

      const remove = el("button", "cart-remove");
      remove.type = "button";
      remove.dataset.remove = line.id;
      remove.setAttribute("aria-label", "Remove " + line.name + " from your combo");
      remove.appendChild(svgIcon(["M6 6l12 12M18 6L6 18"]));

      li.append(name, qtyBox, price, remove);
      cartList.appendChild(li);
    }
    cartEmpty.hidden = state.cart.length > 0;
    cartTotal.textContent = money(cartSubtotal());
    cartCount.textContent = String(state.cart.reduce((n, line) => n + line.qty, 0));

    const saving = cartSaving();
    cartSave.hidden = saving <= 0;
    if (saving > 0) cartSaveAmount.textContent = money(saving);

    store.set("bunzo.bag", JSON.stringify(state.cart));
  }

  function loadBag() {
    const raw = store.get("bunzo.bag");
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved)) return;
      state.cart = saved.filter((line) => line && line.id && typeof line.price === "number" && (line.img || line.chip))
        .map((line) => ({ id: line.id, name: line.name, price: line.price, qty: Math.max(1, line.qty | 0), img: line.img, chip: line.chip, was: line.was }));
      if (state.cart.length) cartRestored.hidden = false;
    } catch (err) { /* unreadable bag: start empty rather than block the page */ }
  }

  function addToCart(entry, quiet) {
    const line = state.cart.find((c) => c.id === entry.id);
    if (line) { line.qty += 1; line.name = entry.name; }
    else state.cart.push({ id: entry.id, name: entry.name, price: entry.price, qty: 1, img: entry.img, chip: entry.chip, was: entry.was });
    renderCart();
    if (cartDone.hidden === false) resetSheet();
    if (!quiet) toast(entry.name + " — added to your combo");
    bag.classList.remove("is-bumped");
    void bag.offsetWidth;
    if (!reduceMotion) bag.classList.add("is-bumped");
  }

  function changeQty(id, delta) {
    const line = state.cart.find((c) => c.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
    renderCart();
    const back = document.querySelector('[data-inc="' + id + '"]') || document.querySelector('[data-remove="' + id + '"]') || $("#cartClear");
    back.focus();
  }

  function removeFromCart(id) {
    const removed = state.cart.find((c) => c.id === id);
    state.cart = state.cart.filter((c) => c.id !== id);
    renderCart();
    const back = document.querySelector('[data-remove="' + id + '"]') || $("#cartClear");
    back.focus();
    if (removed) toast(removed.name + " — removed");
  }

  function emptyBag() {
    state.cart = [];
    renderCart();
    cartRestored.hidden = true;
  }

  function resetSheet() {
    cartDone.hidden = true;
    cartFoot.hidden = false;
    cartList.hidden = false;
  }

  /* ── menu board ────────────────────────────────────────────────────── */
  const menuList = $("#menuList");
  const menuEmpty = $("#menuEmpty");

  function matches(item) {
    if (state.filter !== "all" && item.cat !== state.filter) return false;
    if (!state.query) return true;
    const hay = (item.name + " " + item.desc + " " + item.tags.join(" ") + " " + item.group).toLowerCase();
    return hay.includes(state.query);
  }
  const visibleItems = () => ITEMS.filter(matches);

  function renderMenu() {
    menuList.textContent = "";
    const shown = visibleItems();

    if (shown.length === 0) {
      const where = state.filter === "all" ? "on the board" : "in " + state.filter;
      menuEmpty.textContent = state.query
        ? "Nothing " + where + " matches “" + state.query + "”. Show all to see everything."
        : "No plates " + where + " yet — pick another category, or show all.";
      menuEmpty.hidden = false;
    } else {
      menuEmpty.hidden = true;
    }

    shown.forEach((item, index) => {
      const li = el("li", "line");
      li.dataset.id = item.id;

      const num = el("span", "line-num");
      num.textContent = String(index + 1).padStart(2, "0");

      const thumb = el("img", "line-thumb od-media od-media-cover");
      thumb.src = item.img; thumb.width = item.w; thumb.height = item.h;
      thumb.alt = ""; thumb.loading = "lazy"; thumb.decoding = "async";
      thumb.style.setProperty("--od-ratio", "1 / 1");

      const open = el("button", "line-open");
      open.type = "button";
      open.dataset.open = item.id;
      const name = el("span", "line-name");
      name.textContent = item.name;
      const desc = el("span", "line-desc");
      desc.textContent = item.desc;
      open.append(name, desc);

      const price = el("p", "line-price od-nowrap");
      price.textContent = money(item.price);

      const add = el("button", "btn btn-mini");
      add.type = "button";
      add.dataset.open = item.id;
      add.textContent = "Add";
      add.setAttribute("aria-label", "Open " + item.name + " and pick a sauce");

      li.append(num, thumb, open, price, add);
      menuList.appendChild(li);
    });
  }

  /* ── preview stage ─────────────────────────────────────────────────── */
  const stageImg = $("#stageImg");
  const stageName = $("#stageName");
  const stageDesc = $("#stageDesc");
  const stagePrice = $("#stagePrice");
  const stageAdd = $("#stageAdd");

  function showStage(id) {
    const item = itemById(id);
    if (!item || state.stageId === id) return;
    state.stageId = id;
    stageImg.src = item.img; stageImg.alt = item.alt; stageImg.width = item.w; stageImg.height = item.h;
    stageName.textContent = item.name;
    stageDesc.textContent = item.desc;
    stagePrice.textContent = money(item.price);
    stageAdd.dataset.open = item.id;
    stageAdd.setAttribute("aria-label", "Open " + item.name + " and pick a sauce");
    const frame = $(".stage-frame");
    frame.classList.remove("is-fade");
    void frame.offsetWidth;
    if (!reduceMotion) frame.classList.add("is-fade");
  }

  /* ── plate dialog ──────────────────────────────────────────────────── */
  const itemDialog = $("#itemDialog");
  const itemImg = $("#itemImg");
  const itemTitle = $("#itemTitle");
  const itemDesc = $("#itemDesc");
  const itemPrice = $("#itemPrice");
  const itemBreakdown = $("#itemBreakdown");
  const itemKicker = $("#itemKicker");
  const itemAdd = $("#itemAdd");
  const itemTags = $("#itemTags");
  const itemAllergens = $("#itemAllergens");
  let returnFocus = null;

  function fillList(target, values, cls) {
    target.textContent = "";
    values.forEach((value) => {
      const li = el("li", cls);
      li.textContent = value;
      target.appendChild(li);
    });
  }

  function openItem(id) {
    const item = itemById(id);
    if (!item) return;
    state.dialogId = id;
    returnFocus = document.activeElement;
    itemImg.src = item.img; itemImg.alt = item.alt; itemImg.width = item.w; itemImg.height = item.h;
    itemTitle.textContent = item.name;
    itemDesc.textContent = item.desc;
    itemKicker.textContent = item.group;
    fillList(itemTags, item.tags, "tag");
    fillList(itemAllergens, item.allergens, "allergen");
    /* the sauce choice belongs to this plate, so it starts fresh every time it opens */
    const preset = itemDialog.querySelector('input[name="plateSauce"][value="sauce"]');
    if (preset) preset.checked = true;
    renderItemPrice();
    itemAdd.setAttribute("aria-label", "Add " + item.name + " with the chosen sauce to your combo");
    itemDialog.showModal();
    $("#itemClose").focus();
  }

  /* ── per-plate sauce ───────────────────────────────────────────────── */
  const selectedSauceKey = () => {
    const checked = itemDialog.querySelector('input[name="plateSauce"]:checked');
    return checked && SAUCES[checked.value] ? checked.value : null;
  };

  function renderItemPrice() {
    const item = itemById(state.dialogId);
    if (!item) return;
    const key = selectedSauceKey();
    const sauce = key ? SAUCES[key] : null;
    itemPrice.textContent = money(item.price + (sauce ? sauce.price : 0));
    itemBreakdown.textContent = sauce
      ? item.name + " " + money(item.price) + " + " + sauce.label + " " + money(sauce.price)
      : item.name + " " + money(item.price) + " · no sauce";
  }

  itemDialog.addEventListener("input", renderItemPrice);

  itemAdd.addEventListener("click", () => {
    const item = itemById(state.dialogId);
    if (!item) return;
    const key = selectedSauceKey();
    addToCart({ id: item.id, name: item.name, price: item.price, img: item.img }, !key);
    if (key) {
      const sauce = SAUCES[key];
      /* the sauce line names the plate it belongs to, so two plates can carry two sauces */
      addToCart({ id: "sauce-" + item.id + "-" + key, name: sauce.label + " · for " + item.name, price: sauce.price, chip: sauce.color });
    }
  });

  itemDialog.addEventListener("close", () => {
    const trigger = document.querySelector('[data-open="' + state.dialogId + '"]');
    if (trigger && trigger.isConnected) trigger.focus();
    else if (returnFocus && returnFocus.isConnected) returnFocus.focus();
  });

  /* ── artwork gallery ───────────────────────────────────────────────── */
  const galleryDialog = $("#galleryDialog");
  const galleryImg = $("#galleryImg");
  const galleryCaption = $("#galleryCaption");
  const galleryCount = $("#galleryCount");

  function showGallery(index) {
    const wrapped = (index + GALLERY.length) % GALLERY.length;
    state.galleryIndex = wrapped;
    const item = GALLERY[wrapped];
    galleryImg.src = item.img; galleryImg.alt = item.alt; galleryImg.width = item.w; galleryImg.height = item.h;
    galleryCaption.textContent = item.name;
    galleryCount.textContent = (wrapped + 1) + " / " + GALLERY.length;
    const stage = $(".gallery-stage");
    stage.classList.remove("is-fade");
    void stage.offsetWidth;
    if (!reduceMotion) stage.classList.add("is-fade");
  }

  let galleryDialogTrigger = null;
  function openGallery(key, trigger) {
    galleryDialogTrigger = trigger || document.activeElement;
    /* the trigger names a plate; gallery entries are unique artworks, so match on the
       image itself — Midnight Cola and the fries are the same illustration */
    const wanted = key === "stage" ? itemById(state.stageId) : itemById(key);
    const index = wanted ? GALLERY.findIndex((g) => g.img === wanted.img) : 0;
    showGallery(index < 0 ? 0 : index);
    galleryDialog.showModal();
    $("#galleryClose").focus();
  }

  galleryDialog.addEventListener("close", () => {
    if (galleryDialogTrigger && galleryDialogTrigger.isConnected) galleryDialogTrigger.focus();
  });
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); showGallery(state.galleryIndex + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); showGallery(state.galleryIndex - 1); }
  });
  $("#galleryPrev").addEventListener("click", () => showGallery(state.galleryIndex - 1));

  $("#galleryNext").addEventListener("click", () => showGallery(state.galleryIndex + 1));
  $("#galleryClose").addEventListener("click", () => galleryDialog.close());

  /* ── tower builder ─────────────────────────────────────────────────── */
  const buildForm = $("#buildForm");
  const buildStack = $("#buildStack");
  const buildStage = $(".build-stage");
  const buildLayers = $("#buildLayers");
  const buildSummary = $("#buildSummary");
  const buildPrice = $("#buildPrice");
  const buildBreakdown = $("#buildBreakdown");
  const buildLimit = $("#buildLimit");
  const pattyCount = $("#pattyCount");
  const pattyMinus = $("#pattyMinus");
  const pattyPlus = $("#pattyPlus");
  const buildAdd = $("#buildAdd");
  const buildReset = $("#buildReset");
  const addLabel = buildAdd.textContent;
  let addTimer = 0;

  function readBuild() {
    const data = new FormData(buildForm);
    const patties = Math.min(BUILD.maxPatties, Math.max(BUILD.minPatties, Number(data.get("patties") || state.build.patties)));
    state.build = {
      patties,
      cheese: data.get("cheese") || "none",
      sauce: data.get("sauceOpt") || "fire",
      extras: data.getAll("extra")
    };
  }

  function buildCost() {
    const b = state.build;
    const parts = [["Bun & greens", BUILD.base]];
    parts.push([b.patties + (b.patties > 1 ? " beef patties" : " beef patty"), BUILD.patty * b.patties]);
    if (b.cheese !== "none") parts.push([BUILD.cheese[b.cheese].label, BUILD.cheese[b.cheese].price]);
    parts.push([BUILD.sauce[b.sauce].label, BUILD.sauce[b.sauce].price]);
    b.extras.forEach((key) => { if (BUILD.extras[key]) parts.push([BUILD.extras[key].label, BUILD.extras[key].price]); });
    const total = parts.reduce((sum, part) => sum + part[1], 0);
    return { parts, total };
  }

  function buildSignature() {
    const b = state.build;
    return "build-" + b.patties + "-" + b.cheese + "-" + b.sauce + "-" + (b.extras.slice().sort().join(".") || "plain");
  }

  const STACK_W = 320;
  const layerNodes = new Map();

  /* one entry per layer of the current build, bottom of the stack first */
  function stackLayers(b) {
    const rows = [{ kind: "bun-bottom", key: "bun-bottom", group: "bun-bottom" }];
    for (let i = 0; i < b.patties; i += 1) {
      rows.push({ kind: "patty", key: "patty-" + i, group: "patty", topPatty: i === b.patties - 1 });
      if (b.cheese !== "none") rows.push({ kind: "cheddar", key: "cheddar-" + i, group: "cheese" });
    }
    if (b.cheese === "double") rows.push({ kind: "cheddar", key: "cheddar-top", group: "cheese" });
    rows.push({ kind: "tomato", key: "tomato", group: "tomato" });
    rows.push({ kind: "lettuce", key: "lettuce", group: "lettuce" });
    b.extras.forEach((key) => { if (BUILD.extras[key]) rows.push({ kind: key, key, group: "extra:" + key }); });
    rows.push({ kind: "sauce", key: "sauce", group: "sauce" });
    rows.push({ kind: "bun-top", key: "bun-top", group: "bun-top" });
    return rows;
  }

  function paintStack(rows, b) {
    // --stack-max is the height budget the CSS sets per breakpoint; the stage width is read live
    const stageH = parseFloat(getComputedStyle(buildStage).getPropertyValue("--stack-max")) || 620;
    const stageW = buildStage.clientWidth || 320;
    let line = 0, rawTop = 0, rawWide = 0;
    rows.forEach((row) => {
      const a = LAYER_ART[row.kind];
      const w = a.w * STACK_W, h = w * (a.px[1] / a.px[0]);
      rawTop = Math.max(rawTop, line + a.dy + (row.topPatty ? a.dyLast : 0) + h);
      rawWide = Math.max(rawWide, w);
      line += w * (a.step / a.px[0]);
    });
    const k = Math.min(1, stageH / rawTop, stageW / rawWide);

    const seen = new Set();
    let stackTop = 0, stackWide = 0;
    line = 0;
    rows.forEach((row, i) => {
      const a = LAYER_ART[row.kind];
      const w = a.w * STACK_W * k, h = w * (a.px[1] / a.px[0]);
      const dy = (a.dy + (row.topPatty ? a.dyLast : 0)) * k;
      let node = layerNodes.get(row.key);
      if (!node) {
        node = el("div", "burger-layer is-new");
        const img = document.createElement("img");
        img.src = a.src; img.width = a.px[0]; img.height = a.px[1]; img.alt = "";
        node.append(img);
        node.addEventListener("pointerenter", () => setHot(row.kind, true));
        node.addEventListener("pointerleave", () => setHot(row.kind, false));
        buildStack.append(node);
        layerNodes.set(row.key, node);
      }
      node.dataset.kind = row.kind;
      node.style.setProperty("--y", (line + dy).toFixed(1) + "px");
      node.style.setProperty("--w", w.toFixed(1) + "px");
      node.style.setProperty("--dx", (a.dx * k).toFixed(1) + "px");
      node.style.setProperty("--rot", a.rot + "deg");
      node.style.setProperty("--tint", row.kind === "sauce" ? SAUCE_LOOK[b.sauce] : "none");
      node.style.zIndex = String(i + 1);
      seen.add(row.key);
      stackWide = Math.max(stackWide, w);
      stackTop = Math.max(stackTop, line + dy + h);
      line += w * (a.step / a.px[0]);
    });
    layerNodes.forEach((node, key) => { if (!seen.has(key)) { node.remove(); layerNodes.delete(key); } });
    buildStack.style.setProperty("--stack-w", stackWide.toFixed(1) + "px");
    buildStack.style.setProperty("--stack-h", stackTop.toFixed(1) + "px");
  }

  /* the names live beside the burger: identical layers collapse into one row that prices the group */
  function paintList(rows, b) {
    const groups = [];
    const byGroup = new Map();
    rows.slice().reverse().forEach((row) => {
      let g = byGroup.get(row.group);
      if (!g) { g = { group: row.group, kind: row.kind, label: row.kind === "sauce" ? BUILD.sauce[b.sauce].label : LAYER_NAME[row.kind], count: 0 }; byGroup.set(row.group, g); groups.push(g); }
      g.count += 1;
    });

    buildLayers.textContent = "";
    groups.forEach((g) => {
      const priced = g.group === "patty" ? BUILD.patty * g.count
        : g.group === "cheese" ? BUILD.cheese[b.cheese].price
        : g.group === "sauce" ? BUILD.sauce[b.sauce].price
        : g.group.startsWith("extra:") ? BUILD.extras[g.group.slice(6)].price : 0;
      const removable = g.group === "patty" || g.group === "cheese" || g.group.startsWith("extra:");

      const li = el("li");
      li.dataset.group = g.group; li.dataset.kind = g.kind;
      const name = el("span", "layer-name");
      name.textContent = g.label;
      if (g.count > 1) { const count = el("span", "layer-count"); count.textContent = " ×" + g.count; name.append(count); }
      const price = el("span", "layer-price" + (priced ? "" : " is-included"));
      price.textContent = priced ? money(priced) : "included";
      li.append(name, price);
      li.addEventListener("pointerenter", () => setHot(g.kind, true));
      li.addEventListener("pointerleave", () => setHot(g.kind, false));
      li.addEventListener("focusin", () => setHot(g.kind, true));
      li.addEventListener("focusout", () => setHot(g.kind, false));
      if (removable) {
        const btn = el("button", "layer-remove");
        btn.type = "button";
        btn.dataset.group = g.group;
        btn.disabled = g.group === "patty" && b.patties <= BUILD.minPatties;
        btn.setAttribute("aria-label", "Remove one " + g.label.toLowerCase());
        btn.append(svgIcon(["M6 6l12 12M18 6L6 18"]));
        li.append(btn);
      }
      buildLayers.append(li);
    });
  }

  function setHot(kind, on) {
    buildLayers.querySelectorAll('li[data-kind="' + kind + '"]').forEach((li) => li.classList.toggle("is-hot-row", on));
    buildStack.querySelectorAll('.burger-layer[data-kind="' + kind + '"]').forEach((node) => node.classList.toggle("is-hot", on));
  }

  function renderBuild() {
    const b = state.build;
    const cost = buildCost();

    pattyCount.textContent = String(b.patties);
    pattyMinus.disabled = b.patties <= BUILD.minPatties;
    pattyPlus.disabled = b.patties >= BUILD.maxPatties;
    buildReset.disabled = b.patties === HOUSE_BUILD.patties && b.cheese === HOUSE_BUILD.cheese &&
      b.sauce === HOUSE_BUILD.sauce && b.extras.length === HOUSE_BUILD.extras.length &&
      HOUSE_BUILD.extras.every((key) => b.extras.includes(key));
    buildLimit.hidden = b.patties >= BUILD.maxPatties || b.patties <= BUILD.minPatties;
    buildLimit.textContent = b.patties >= BUILD.maxPatties
      ? "Five patties is the tallest this bun will hold."
      : "One patty is the smallest tower we build.";

    const stack = stackLayers(b);
    paintStack(stack, b);
    paintList(stack, b);

    const words = [b.patties + (b.patties > 1 ? " patties" : " patty"), BUILD.cheese[b.cheese].label, BUILD.sauce[b.sauce].label];
    if (b.extras.length) words.push(b.extras.map((key) => BUILD.extras[key].label).join(", "));
    buildSummary.textContent = words.join(" · ");
    buildPrice.textContent = money(cost.total);
    buildBreakdown.textContent = cost.parts.map((part) => part[0] + " " + money(part[1])).join(" + ");
  }

  function resetBuild() {
    buildForm.reset();
    state.build = { patties: HOUSE_BUILD.patties, cheese: HOUSE_BUILD.cheese, sauce: HOUSE_BUILD.sauce, extras: HOUSE_BUILD.extras.slice() };
    renderBuild();
    buildAdd.focus();
    toast("Back to the house build");
  }

  buildForm.addEventListener("input", () => { readBuild(); renderBuild(); });
  buildForm.addEventListener("submit", (event) => event.preventDefault());
  pattyMinus.addEventListener("click", () => { state.build.patties = Math.max(BUILD.minPatties, state.build.patties - 1); syncPatties(); });
  pattyPlus.addEventListener("click", () => { state.build.patties = Math.min(BUILD.maxPatties, state.build.patties + 1); syncPatties(); });
  function syncPatties() {
    const field = buildForm.querySelector('input[name="patties"]');
    if (field) field.value = String(state.build.patties);
    renderBuild();
  }
  buildAdd.addEventListener("click", () => {
    readBuild();
    const cost = buildCost();
    addToCart({
      id: buildSignature(),
      name: "My tower — " + state.build.patties + " beef, " + BUILD.cheese[state.build.cheese].label + ", " + BUILD.sauce[state.build.sauce].label,
      price: cost.total,
      img: "assets/burger.webp"
    });
    /* the button shows it landed, and stays locked while it does so the build cannot be added twice */
    buildAdd.disabled = true;
    buildAdd.classList.add("is-done");
    buildAdd.textContent = "In your combo";
    clearTimeout(addTimer);
    addTimer = setTimeout(() => {
      buildAdd.disabled = false;
      buildAdd.classList.remove("is-done");
      buildAdd.textContent = addLabel;
    }, 1800);
  });
  buildReset.addEventListener("click", resetBuild);

  buildLayers.addEventListener("click", (event) => {
    const btn = event.target.closest(".layer-remove");
    if (btn && !btn.disabled) removeLayer(btn.dataset.group);
  });

  /* the list removes the same thing the controls would, so state, pricing and the cart stay as they are */
  function removeLayer(group) {
    const b = state.build;
    if (group === "patty") {
      if (b.patties <= BUILD.minPatties) return;
      state.build.patties = b.patties - 1;
      syncPatties();
      toast("One patty off");
      return;
    }
    if (group === "cheese") {
      const next = b.cheese === "double" ? "single" : "none";
      const field = buildForm.querySelector('input[name="cheese"][value="' + next + '"]');
      if (field) field.checked = true;
      readBuild(); renderBuild();
      toast(next === "none" ? "Cheese off" : "Single cheddar");
      return;
    }
    if (group.startsWith("extra:")) {
      const key = group.slice(6);
      const field = buildForm.querySelector('input[name="extra"][value="' + key + '"]');
      if (field) field.checked = false;
      readBuild(); renderBuild();
      toast(BUILD.extras[key].label + " off");
    }
  }

  window.addEventListener("resize", () => renderBuild());

  /* ── filters and search ────────────────────────────────────────────── */
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.classList.contains("is-on"))));
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.cat;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-on", on);
        c.setAttribute("aria-pressed", String(on));
      });
      applyBoard();
    });
  });
  function applyBoard() {
    renderMenu();
    const first = visibleItems()[0];
    if (first) showStage(first.id);
  }

  /* ── delegated actions ─────────────────────────────────────────────── */
  document.addEventListener("click", (event) => {
    const combo = event.target.closest("[data-combo]");
    if (combo) {
      const entry = COMBOS[combo.dataset.combo];
      if (entry) {
        const item = itemById(entry.id);
        addToCart({ id: entry.id, name: entry.name, price: entry.price, was: entry.was, img: item ? item.img : "assets/burger.webp" });
      }
      return;
    }
    const open = event.target.closest("[data-open]");
    if (open) { openItem(open.dataset.open); return; }
    const zoom = event.target.closest("[data-gallery]");
    if (zoom) { openGallery(zoom.dataset.gallery, zoom); return; }
    const inc = event.target.closest("[data-inc]");
    if (inc) { changeQty(inc.dataset.inc, 1); return; }
    const dec = event.target.closest("[data-dec]");
    if (dec) { changeQty(dec.dataset.dec, -1); return; }
    const remove = event.target.closest("[data-remove]");
    if (remove) removeFromCart(remove.dataset.remove);
  });

  menuList.addEventListener("pointerover", (event) => {
    const line = event.target.closest(".line");
    if (line) showStage(line.dataset.id);
  });
  menuList.addEventListener("focusin", (event) => {
    const line = event.target.closest(".line");
    if (line) showStage(line.dataset.id);
  });

  /* ── bag sheet ─────────────────────────────────────────────────────── */
  const cartDialog = $("#cartDialog");
  cartDialog.addEventListener("close", () => {
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
  });
  function openCart(trigger) {
    returnFocus = trigger || document.activeElement;
    cartDialog.showModal();
    $("#cartClose").focus();
  }
  $("#cartOpen").addEventListener("click", (event) => openCart(event.currentTarget));
  $("#finalOpen").addEventListener("click", (event) => openCart(event.currentTarget));
  $("#cartClose").addEventListener("click", () => cartDialog.close());
  $("#itemClose").addEventListener("click", () => itemDialog.close());
  $("#cartClear").addEventListener("click", () => {
    if (state.cart.length === 0) { toast("The bag is already empty"); return; }
    emptyBag();
    toast("Combo emptied");
    $("#cartOpen").focus();
  });
  $("#cartSend").addEventListener("click", () => {
    if (state.cart.length === 0) { toast("Nothing in the bag yet"); return; }
    $("#doneTotal").textContent = "Total " + money(cartSubtotal());
    cartFoot.hidden = true;
    cartList.hidden = true;
    cartEmpty.hidden = true;
    cartDone.hidden = false;
    $("#cartAgain").focus();
  });
  $("#cartAgain").addEventListener("click", () => {
    emptyBag();
    resetSheet();
    $("#cartOpen").focus();
  });

  /* ── nav ───────────────────────────────────────────────────────────── */
  const bar = $(".bar");
  const navToggle = $("#navToggle");
  function closeNav(returnToTrigger) {
    if (!bar.classList.contains("is-open")) return;
    bar.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    if (returnToTrigger) navToggle.focus();
  }
  navToggle.addEventListener("click", () => {
    const open = bar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".bar-nav a").forEach((link) => link.addEventListener("click", () => closeNav(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav(true);
  });

  /* ── counter search (sample listings) ──────────────────────────────── */
  const counterList = $("#counterList");
  const counterEmpty = $("#counterEmpty");
  const counterQuery = $("#counterQuery");

  function renderCounters() {
    const q = counterQuery.value.trim().toLowerCase();
    const hits = q ? STORES.filter((s) => (s.name + " " + s.meta + " " + s.keys).toLowerCase().includes(q)) : STORES;
    counterList.textContent = "";
    for (const s of hits) {
      const li = el("li");
      const name = el("span", "counter-name");
      name.textContent = s.name;
      const meta = el("span", "counter-meta");
      meta.textContent = s.meta;
      li.append(name, meta);
      counterList.appendChild(li);
    }
    counterEmpty.hidden = hits.length > 0;
  }
  $("#counterGo").addEventListener("click", renderCounters);
  counterQuery.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); renderCounters(); }
  });
  counterQuery.addEventListener("input", renderCounters);

  $("#year").textContent = String(new Date().getFullYear());

  loadBag();
  renderMenu();
  renderCart();
  renderCounters();
  renderBuild();
})();
