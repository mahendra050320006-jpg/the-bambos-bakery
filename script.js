

// Force reset command to clear old browser cache memory from previous versions
if (!localStorage.getItem("bambos_v2_refresh")) {
    localStorage.clear();
    localStorage.setItem("bambos_v2_refresh", "true");
}

const INITIAL_INVENTORY_SEED = [
    { id: "c1", name: "Classic Iced Latte", category: "coffee", price: 100, img: "images/classic-iced-latte.jpg", desc: "Chilled, creamy espresso layers beaten to hand-crafted textured perfection.", hidden: false },
    { id: "c2", name: "Vietnamese Cold Foamed Latte", category: "coffee", price: 120, img: "images/vietnamese-cold-foamed-latte.jpg", desc: "Divine sweet-foamed velvet top balancing deep intense drip condensed espresso.", hidden: false },
    { id: "c3", name: "German Iced Latte", category: "coffee", price: 120, img: "images/german-iced-latte.jpg", desc: "Strong, well-balanced specialty espresso combined with sea-salt accent infusions.", hidden: false },
    { id: "c4", name: "Cold Coco", category: "coffee", price: 100, img: "images/cold-coco.jpg", desc: "Rich, dense cocoa bases meticulously swirled with chilled milk bases.", hidden: false },
    { id: "d1", name: "Biscoff Bliss", category: "donuts", price: 130, img: "images/biscoff-bliss.jpg", desc: "Gourmet caramelized cookie butter glaze topped with authentic crunchy Lotus biscuit crumbs.", hidden: false },
    { id: "d2", name: "Mango Mastani", category: "donuts", price: 130, img: "images/mango-mastani.jpg", desc: "Sun-ripened premium mango reduction coulis base, crowned with diced fresh seasonal mangoes.", hidden: false },
    { id: "d3", name: "Pistachio Paradise", category: "donuts", price: 120, img: "images/pistachio-paradise.jpg", desc: "Artisanal roasted Mediterranean pistachio cream velvet frosting layer finish.", hidden: false },
    { id: "d4", name: "Naughty Nutella", category: "donuts", price: 130, img: "images/naughty-nutella.jpg", desc: "Decadent pure hazelnut premium spread injection, dusted with toasted structural nut shavings.", hidden: false },
    { id: "d5", name: "Devil Chocolate", category: "donuts", price: 120, img: "images/devil-chocolate.jpg", desc: "Intense dark Belgian chocolate shell crumb, layered for hardcore pure cacao devotees.", hidden: false }
];

const INITIAL_METADATA_SEED = { 
    email: "management@thebambos.com", 
    phone: "+91 95992 82550", 
    instagram: "https://www.instagram.com/chatkaraa_on_wheels" 
};

// Vault parameters for ultra-premium cinematic mystery mode
const INITIAL_SPOTLIGHT_SEED = { 
    name: "", 
    price: "", 
    img: "images/biscoff-bliss.jpg", 
    desc: "A secret creation is about to make its debut. Crafted in absolute silence. Revealed only for a select few guests who dare to taste happiness.", 
    countdownTarget: new Date(Date.now() + 6*24*60*60*1000).toISOString() 
};

let boutiqueCatalog = JSON.parse(localStorage.getItem("bambos_catalog")) || INITIAL_INVENTORY_SEED;
let boutiqueMeta = JSON.parse(localStorage.getItem("bambos_metadata")) || INITIAL_METADATA_SEED;
let boutiqueSpotlight = JSON.parse(localStorage.getItem("bambos_spotlight")) || INITIAL_SPOTLIGHT_SEED;
let clientCartArray = JSON.parse(localStorage.getItem("bambos_cart")) || [];

// High-resolution premium product assets matrix array
const RUNTIME_SLIDESHOW_ARRAY = [
    "images/classic-iced-latte.jpg", 
    "images/vietnamese-cold-foamed-latte.jpg", 
    "images/german-iced-latte.jpg", 
    "images/biscoff-bliss.jpg", 
    "images/mango-mastani.jpg"
];

function synchroniseDataState() {
    localStorage.setItem("bambos_catalog", JSON.stringify(boutiqueCatalog)); 
    localStorage.setItem("bambos_metadata", JSON.stringify(boutiqueMeta));
    localStorage.setItem("bambos_spotlight", JSON.stringify(boutiqueSpotlight)); 
    localStorage.setItem("bambos_cart", JSON.stringify(clientCartArray));
    updateGlobalUINodes();
}

document.addEventListener("DOMContentLoaded", () => {
    const lc = document.getElementById("loading-screen"); 
    if(lc) { setTimeout(() => { lc.style.opacity = "0"; setTimeout(() => { lc.style.display = "none"; }, 600); }, 300); }
    
    const sa = document.getElementById("hero-slideshow-anchor");
    if(sa) {
        sa.innerHTML = ""; 
        RUNTIME_SLIDESHOW_ARRAY.forEach((url, i) => { 
            const s = document.createElement("div"); 
            s.className = `hero-slide ${i === 0 ? 'active' : ''}`; 
            s.style.backgroundImage = `url('${url}')`; sa.appendChild(s); 
        });
        let cur = 0; 
        setInterval(() => { 
            const slides = document.querySelectorAll(".hero-slide"); if(!slides.length) return; 
            slides[cur].classList.remove("active"); cur = (cur + 1) % slides.length; slides[cur].classList.add("active"); 
        }, 4000);
    }
    
    const revealNodes = document.querySelectorAll(".reveal-on-scroll"); 
    if(revealNodes.length > 0) { const obs = new IntersectionObserver((entries) => { entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("revealed"); }); }, { threshold: 0.05 }); revealNodes.forEach(n => obs.observe(n)); }
    
    window.addEventListener("scroll", () => { 
        const nav = document.querySelector(".navbar"); const top = document.getElementById("back-to-top-anchor"); 
        if(nav) window.scrollY > 30 ? nav.classList.add("sticky") : nav.classList.remove("sticky"); 
        if(top) window.scrollY > 300 ? top.classList.add("show") : top.classList.remove("show"); 
    });
    
    if(document.getElementById("menu-cards-injection-target")) { 
        renderClientMenuCatalog("all"); hydrateClientStaticContactFields(); initializeMysterySpotlightClock(); 
    }
    updateGlobalUINodes();
});

function updateGlobalUINodes() { 
    const cn = document.getElementById("global-cart-counter"); if(cn) cn.innerText = clientCartArray.reduce((a, c) => a + c.qty, 0); renderCartDrawerElements(); 
}

function hydrateClientStaticContactFields() { 
    if(!document.getElementById("ctx-display-address")) return; 
    document.getElementById("ctx-display-phone").innerText = boutiqueMeta.phone; 
    document.getElementById("ctx-display-phone").href = `tel:${boutiqueMeta.phone.replace(/\s+/g, '')}`; 
    document.getElementById("ctx-display-email").innerText = boutiqueMeta.email; 
    document.getElementById("ctx-display-email").href = `mailto:${boutiqueMeta.email}`; 
    document.getElementById("ctx-display-instagram").href = boutiqueMeta.instagram; 
    document.getElementById("floating-whatsapp-action").href = `https://wa.me/${boutiqueMeta.phone.replace(/[^0-9]/g, '')}`; 
}


function renderClientMenuCatalog(f = "all") {
    const target = document.getElementById("menu-cards-injection-target"); 
    if(!target) return; 
    target.innerHTML = "";

    const filtered = boutiqueCatalog.filter(i => !i.hidden && (f === "all" || i.category === f));
    
    filtered.forEach(item => {
        target.insertAdjacentHTML("beforeend", `
            <article class="menu-card">
                <div class="card-img-wrapper">
                    <div class="card-badges"><span class="badge-eggfree">Egg Free</span></div>
                    <img src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500'">
                </div>
                <div class="card-info">
                    <div class="card-header-meta">
                        <h3 class="dish-title">${item.name}</h3>
                        <span class="dish-price">₹${item.price}</span>
                    </div>
                    <p class="dish-desc">${item.desc}</p>
                    <button class="btn-add-cart" onclick="addItemToCartPipeline('${item.id}')">Add To Cart</button>
                </div>
            </article>
        `);
    });
}

function filterCategory(cat) { 
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active")); 
    event.target.classList.add("active"); 
    renderClientMenuCatalog(cat); 
}

function initializeMysterySpotlightClock() {
    const sw = document.getElementById("weekly-special-runtime-wrapper"); 
    if(!sw) return;
    
    // अगर नाम और प्राइस खाली है तो अल्ट्रा-प्रीमियम मिस्ट्री मोड ऑन करें
    const title = boutiqueSpotlight.name ? boutiqueSpotlight.name : "Mystery Signature Item";
    const priceText = boutiqueSpotlight.price ? `₹${boutiqueSpotlight.price}` : "Price: Locked in Vault";
    
    sw.innerHTML = `
        <div class="special-img-side">
            <img src="${boutiqueSpotlight.img}">
            <div class="mystery-vapor-overlay"></div>
            <div class="steam-smoke-effect"></div>
        </div>
        <div class="special-content-side">
            <span class="badge-mystery-confidential">Chef's Confidential Creation</span>
            <h3 class="mystery-cinematic-title" id="typing-cinematic-target"></h3>
            <span class="dish-price" style="font-size:1.5rem;display:block;margin-bottom:10px;color:var(--warm-yellow);font-weight:600">${priceText}</span>
            <div class="live-reservation-counter">Only 14 Early Invitations Left</div>
            <p class="dish-desc" style="margin-bottom:15px;font-style:italic">${boutiqueSpotlight.desc}</p>
            <div class="reveal-progress-container"><div class="reveal-progress-bar-fill"></div></div>
            <span style="font-size:0.75rem;color:var(--muted-gray);display:block;margin-top:-20px;margin-bottom:20px;letter-spacing:1px;text-transform:uppercase">The Reveal is Near...</span>
            <div class="countdown-box" id="spotlight-timer-ticker-nodes">
                <div class="count-node"><span class="count-num" id="t-days">00</span><span class="count-label">Days</span></div>
                <div class="count-node"><span class="count-num" id="t-hours">00</span><span class="count-label">Hrs</span></div>
                <div class="count-node"><span class="count-num" id="t-mins">00</span><span class="count-label">Mins</span></div>
                <div class="count-node"><span class="count-num" id="t-secs">00</span><span class="count-label">Secs</span></div>
            </div>
            <button class="btn-premium btn-unlock-secret" style="margin-top:20px;width:max-content;" onclick="addSpotlightToCartPipeline()">Unlock the Secret</button>
        </div>
    `;
    
    let idx = 0; const tgt = document.getElementById("typing-cinematic-target");
    function type() { if(idx < title.length) { tgt.innerHTML += title.charAt(idx); idx++; setTimeout(type, 80); } } 
    setTimeout(type, 500);
    
    function tick() { 
        const diff = new Date(boutiqueSpotlight.countdownTarget).getTime() - Date.now(); 
        if(diff<=0) return; 
        document.getElementById("t-days").innerText = Math.floor(diff/(1000*60*60*24)).toString().padStart(2,'0'); 
        document.getElementById("t-hours").innerText = Math.floor((diff%(1000*60*60*24))/(1000*60*60)).toString().padStart(2,'0'); 
        document.getElementById("t-mins").innerText = Math.floor((diff%(1000*60*60))/(1000*60)).toString().padStart(2,'0'); 
        document.getElementById("t-secs").innerText = Math.floor((diff%(1000*60))/1000).toString().padStart(2,'0'); 
    }
    setInterval(tick, 1000); tick();
}

function toggleCart(o) { const d = document.getElementById("cart-drawer-element"); const s = document.getElementById("cart-screen-overlay"); o ? (d.classList.add("open"), s.classList.add("open")) : (d.classList.remove("open"), s.classList.remove("open")); }
function addItemToCartPipeline(id) { const item = boutiqueCatalog.find(i => i.id === id); if(!item) return; const match = clientCartArray.find(i => i.id === id); match ? match.qty++ : clientCartArray.push({ id: item.id, name: item.name, price: item.price, img: item.img, qty: 1 }); synchroniseDataState(); toggleCart(true); }
function addSpotlightToCartPipeline() { const match = clientCartArray.find(i => i.id === "spotlight_item"); const t = boutiqueSpotlight.name ? boutiqueSpotlight.name : "Mystery Item Allocation"; const p = boutiqueSpotlight.price ? boutiqueSpotlight.price : 150; match ? match.qty++ : clientCartArray.push({ id: "spotlight_item", name: t, price: p, img: boutiqueSpotlight.img, qty: 1 }); synchroniseDataState(); toggleCart(true); }
function mutateCartQty(id, d) { const item = clientCartArray.find(i => i.id === id); if(!item) return; item.qty += d; if(item.qty <= 0) clientCartArray = clientCartArray.filter(i => i.id !== id); synchroniseDataState(); }
// Cart Builder Interface Engine
function removeLineItemFromCart(id) { clientCartArray = clientCartArray.filter(i => i.id !== id); synchroniseDataState(); }
function renderCartDrawerElements() {
    const container = document.getElementById("cart-items-injected-target"); if(!container) return; container.innerHTML = ""; let sum = 0;
    clientCartArray.forEach(i => { sum += (i.price * i.qty); container.insertAdjacentHTML("beforeend", `<div class="cart-item"><img src="${i.img}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=100'"><div class="cart-item-details"><div class="cart-item-name">${i.name}</div><div class="cart-item-price">₹${i.price}</div><div class="quantity-control"><button class="qty-btn" onclick="mutateCartQty('${i.id}', -1)">-</button><span>${i.qty}</span><button class="qty-btn" onclick="mutateCartQty('${i.id}', 1)">+</button></div></div><button class="remove-item" onclick="removeLineItemFromCart('${i.id}')"><i class="fa-regular fa-trash-can fa-lg"></i></button></div>`); });
    const node = document.getElementById("cart-calculated-total-display"); if(node) node.innerText = `₹${sum}`;
}
function executeWhatsAppCheckout() {
    const n = document.getElementById("cust-delivery-name").value.trim(), p = document.getElementById("cust-delivery-phone").value.trim(), a = document.getElementById("cust-delivery-address").value.trim(), f = document.getElementById("cust-fulfillment-method").value;
    if(!n || !p || !a || !clientCartArray.length) { alert("Complete details / check cart."); return; }
    let body = `Hello The Bambo's Bakery & Café,\n\nI would like to order:\n`; let tot = 0; clientCartArray.forEach(i => { body += `${i.qty} x ${i.name} - ₹${i.price * i.qty}\n`; tot += (i.price * i.qty); });
    body += `\nTotal: ₹${tot}\n\nName: ${n}\nPhone: ${p}\nAddress: ${a}\nFulfillment: ${f}\n\nPlease confirm my order.`;
    window.open(`https://wa.me/${boutiqueMeta.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(body)}`, '_blank'); clientCartArray = []; synchroniseDataState(); toggleCart(false);
}
function hydrateAdminFormFields() {
    if(!document.getElementById("admin-metadata-form")) return;
    document.getElementById("meta-input-email").value = boutiqueMeta.email; document.getElementById("meta-input-phone").value = boutiqueMeta.phone;
    document.getElementById("spot-input-name").value = boutiqueSpotlight.name; document.getElementById("spot-input-price").value = boutiqueSpotlight.price;
    document.getElementById("spot-input-img").value = boutiqueSpotlight.img; document.getElementById("spot-input-desc").value = boutiqueSpotlight.desc;
    const t = new Date(boutiqueSpotlight.countdownTarget); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); document.getElementById("spot-input-countdown").value = t.toISOString().slice(0,16);
}
function saveMetadataChanges(e) { e.preventDefault(); boutiqueMeta.email = document.getElementById("meta-input-email").value.trim(); boutiqueMeta.phone = document.getElementById("meta-input-phone").value.trim(); synchroniseDataState(); alert("Saved."); }
function saveSpotlightChanges(e) { e.preventDefault(); boutiqueSpotlight.name = document.getElementById("spot-input-name").value.trim(); const pr = document.getElementById("spot-input-price").value; boutiqueSpotlight.price = pr ? parseInt(pr) : ""; boutiqueSpotlight.img = document.getElementById("spot-input-img").value.trim(); boutiqueSpotlight.desc = document.getElementById("spot-input-desc").value.trim(); boutiqueSpotlight.countdownTarget = new Date(document.getElementById("spot-input-countdown").value).toISOString(); synchroniseDataState(); alert("Mystery Spotlight Updated."); }
function renderAdminCatalog() {
    const sink = document.getElementById("admin-catalog-render-sink"); if(!sink) return; sink.innerHTML = "";
    boutiqueCatalog.forEach(i => { sink.insertAdjacentHTML("beforeend", `<div class="admin-item-row" style="${i.hidden ? 'opacity:0.5;background:#222' : ''}"><img src="${i.img}" class="admin-row-img" onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500'"><div class="admin-row-info"><div class="admin-row-name">${i.name} <span style="color:var(--warm-yellow)">(${i.category})</span></div><div class="admin-row-meta">₹${i.price} | ${i.desc.substring(0,25)}...</div></div><div class="admin-row-actions"><button class="btn-row-toggle" onclick="toggleItemVisibilityState('${i.id}')"><i class="fa-solid ${i.hidden ? 'fa-eye-slash' : 'fa-eye'}"></i></button><button class="btn-row-edit" onclick="loadItemIntoInventoryFormEditor('${i.id}')"><i class="fa-solid fa-pen"></i></button><button class="btn-row-del" onclick="deleteItemFromInventoryCatalog('${i.id}')"><i class="fa-solid fa-trash-can"></i></button></div></div>`); });
}
function saveInventoryItem(e) { e.preventDefault(); const id = document.getElementById("inv-input-id").value, n = document.getElementById("inv-input-name").value.trim(), c = document.getElementById("inv-input-category").value, p = parseInt(document.getElementById("inv-input-price").value), img = document.getElementById("inv-input-img").value.trim(), d = document.getElementById("inv-input-desc").value.trim(); if(id) { const match = boutiqueCatalog.find(i => i.id === id); if(match) { match.name = n; match.category = c; match.price = p; match.img = img; match.desc = d; } } else { boutiqueCatalog.push({ id: "item_"+Date.now(), name: n, category: c, price: p, img: img, desc: d, hidden: false }); } synchroniseDataState(); resetInventoryForm(); renderAdminCatalog(); alert("Catalog Updated."); }
function loadItemIntoInventoryFormEditor(id) { const m = boutiqueCatalog.find(i => i.id === id); if(!m) return; document.getElementById("inv-input-id").value = m.id; document.getElementById("inv-input-name").value = m.name; document.getElementById("inv-input-category").value = m.category; document.getElementById("inv-input-price").value = m.price; document.getElementById("inv-input-img").value = m.img; document.getElementById("inv-input-desc").value = m.desc; document.getElementById("inv-submit-btn").innerText = "Update Masterpiece"; document.getElementById("inv-cancel-btn").style.display = "inline-block"; }
function resetInventoryForm() { document.getElementById("inv-input-id").value = ""; document.getElementById("admin-inventory-form").reset(); document.getElementById("inv-submit-btn").innerText = "Register Masterpiece"; document.getElementById("inv-cancel-btn").style.display = "none"; }
// Operational Hooks
function toggleItemVisibilityState(id) { const m = boutiqueCatalog.find(i => i.id === id); if(!m) return; m.hidden = !m.hidden; synchroniseDataState(); renderAdminCatalog(); }
function deleteItemFromInventoryCatalog(id) { if(confirm("Delete item?")) { boutiqueCatalog = boutiqueCatalog.filter(i => i.id !== id); synchroniseDataState(); renderAdminCatalog(); } }

