document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");
  const actionButton = document.getElementById("actionButton");
  const countElement = document.getElementById("count");
  const messageElement = document.getElementById("message");

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  let clickCount = 0;

  if (actionButton && countElement && messageElement) {
    actionButton.addEventListener("click", () => {
      clickCount += 1;
      countElement.textContent = String(clickCount);

      if (clickCount === 1) {
        messageElement.textContent = "Nice! You clicked once.";
      } else if (clickCount < 5) {
        messageElement.textContent = `Great! You have clicked ${clickCount} times.`;
      } else {
        messageElement.textContent = "You're on a roll! Keep going ✨";
      }
    });
  }
});


    // ---------- Data ----------
    const usdToBdt = 120;
    const categoryMap = {
      Electronics: "ইলেকট্রনিক্স",
      Clothing: "পোশাক",
      Home: "ঘরোয়া",
      Beauty: "বিউটি",
      Sports: "খেলাধুলা",
    };
    const products = [
      { id:1, title:"ওয়্যারলেস ব্লুটুথ হেডফোন", price:89.99, category:"Electronics",
        description:"উচ্চমানের ওয়্যারলেস হেডফোন, নয়েজ ক্যান্সেলেশন ও ৩০ ঘণ্টা ব্যাটারি লাইফ।",
        rating:4.5, reviews:128,
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
        isNew:true, inWishlist:false },
      { id:2, title:"স্মার্ট ফিটনেস ট্র্যাকার", price:59.99, category:"Electronics",
        description:"স্টেপ, হার্ট রেট, ঘুমের ধরণসহ আরও অনেক কিছু ট্র্যাক করুন।",
        rating:4.2, reviews:86,
        image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80",
        isNew:false, inWishlist:true },
      { id:3, title:"অর্গানিক কটন টি-শার্ট", price:24.99, category:"Clothing",
        description:"১০০% অর্গানিক কটনে তৈরি আরামদায়ক ও পরিবেশবান্ধব টি-শার্ট।",
        rating:4.7, reviews:215,
        image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80",
        isNew:true, inWishlist:false },
      { id:4, title:"স্টেইনলেস স্টিল ওয়াটার বোতল", price:19.99, category:"Home",
        description:"দৃঢ় বোতল—ঘন্টার পর ঘন্টা গরম/ঠান্ডা রাখে।",
        rating:4.8, reviews:342,
        image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80",
        isNew:false, inWishlist:false },
      { id:5, title:"ওয়্যারলেস চার্জিং প্যাড", price:29.99, category:"Electronics",
        description:"কেব্ল ছাড়া দ্রুত চার্জিং—Qi সমর্থিত ডিভাইসের জন্য।",
        rating:4.3, reviews:94,
        image:"https://images.unsplash.com/photo-1633381638729-27f730955c23?auto=format&fit=crop&w=2070&q=80",
        isNew:false, inWishlist:false },
      { id:6, title:"প্রিমিয়াম স্কিনকেয়ার সেট", price:79.99, category:"Beauty",
        description:"সব ধরনের ত্বকের জন্য ক্লিনজার, টোনার ও ময়েশ্চারাইজার।",
        rating:4.9, reviews:178,
        image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
        isNew:true, inWishlist:false },
      { id:7, title:"যোগা ম্যাট", price:34.99, category:"Sports",
        description:"নন-স্লিপ, ইকো-ফ্রেন্ডলি ম্যাট—ক্যারি স্ট্র্যাপসহ।",
        rating:4.6, reviews:156,
        image:"https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=80",
        isNew:false, inWishlist:false },
      { id:8, title:"পোর্টেবল ব্লুটুথ স্পিকার", price:49.99, category:"Electronics",
        description:"ওয়াটারপ্রুফ, ১২ ঘণ্টা ব্যাটারি—ক্রিস্প ও পরিষ্কার সাউন্ড।",
        rating:4.4, reviews:203,
        image:"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1000&q=80",
        isNew:false, inWishlist:false },
      { id:9, title:"পোর্টেবল ব্লুটুথ স্পিকার", price:49.99, category:"Electronics",
        description:"ওয়াটারপ্রুফ, ১২ ঘণ্টা ব্যাটারি—ক্রিস্প ও পরিষ্কার সাউন্ড।",
        rating:4.4, reviews:203,
        image:"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1000&q=80",
        isNew:false, inWishlist:false },
    ];

    // ---------- State ----------
    let currentView = "grid";
    let currentCategory = "";
    let currentSort = "default";
    let currentSearch = "";
    let currentPage = 1;
    const productsPerPage = 6;
    const cart = [];
    let selectedProduct = null;
    let step = 1;

    // ---------- Helpers ----------
    const bnLocale = "bn-BD";
    const formatBDT = (usd) => {
      const bdt = Math.round(usd * usdToBdt);
      return "৳" + bdt.toLocaleString(bnLocale);
    };

    function setContainerView() {
      const container = document.getElementById("products-container");
      container.className = currentView === "list" ? "products-list" : "products-grid";
    }

    function getFilteredProducts() {
      let filtered = [...products];

      if (currentCategory) {
        filtered = filtered.filter(p => p.category === currentCategory);
      }

      if (currentSearch) {
        const needle = currentSearch.trim().toLowerCase();
        filtered = filtered.filter(p =>
          p.title.toLowerCase().includes(needle) ||
          p.description.toLowerCase().includes(needle)
        );
      }

      switch (currentSort) {
        case "price-asc": filtered.sort((a,b)=>a.price-b.price); break;
        case "price-desc": filtered.sort((a,b)=>b.price-a.price); break;
        case "rating": filtered.sort((a,b)=>b.rating-a.rating); break;
        case "name": filtered.sort((a,b)=>a.title.localeCompare(b.title,"bn")); break;
      }
      return filtered;
    }

    function getPaginatedProducts(list) {
      const start = (currentPage - 1) * productsPerPage;
      return list.slice(start, start + productsPerPage);
    }

    function renderPagination(total) {
      const totalPages = Math.ceil(total / productsPerPage);
      const pag = document.getElementById("pagination");
      pag.innerHTML = "";
      if (totalPages <= 1) return;

      const makeBtn = (html, disabled, onClick, active=false) => {
        const btn = document.createElement("button");
        btn.innerHTML = html;
        if (disabled) btn.disabled = true;
        if (active) btn.classList.add("active");
        btn.addEventListener("click", onClick);
        pag.appendChild(btn);
      };

      makeBtn('<i class="fas fa-chevron-left"></i>', currentPage===1, () => { currentPage--; renderProducts(); });
      for (let i=1; i<=totalPages; i++) {
        makeBtn(String(i), false, () => { currentPage = i; renderProducts(); }, currentPage===i);
      }
      makeBtn('<i class="fas fa-chevron-right"></i>', currentPage===totalPages, () => { currentPage++; renderProducts(); });
    }

    function renderProducts() {
      setContainerView();
      const container = document.getElementById("products-container");
      const list = getFilteredProducts();
      const pageItems = getPaginatedProducts(list);
      container.innerHTML = "";

      if (list.length === 0) {
        container.innerHTML = `
          <div class="no-results">
            <i class="fas fa-search" style="font-size:3rem;margin-bottom:1rem"></i>
            <h3>কোনো পণ্য পাওয়া যায়নি</h3>
            <p>অনুসন্ধান বা ফিল্টার পরিবর্তন করে দেখুন</p>
          </div>`;
        document.getElementById("pagination").innerHTML = "";
        return;
      }

      pageItems.forEach(product => {
        // rating stars
        const fullStars = Math.floor(product.rating);
        const hasHalf = product.rating % 1 >= 0.5;
        let starsHtml = "";
        for (let i=0; i<5; i++) {
          if (i < fullStars) starsHtml += '<i class="fas fa-star"></i>';
          else if (i === fullStars && hasHalf) starsHtml += '<i class="fas fa-star-half-alt"></i>';
          else starsHtml += '<i class="far fa-star"></i>';
        }

        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("data-id", product.id);
        card.innerHTML = `
          <div class="image-container">
            <img src="${product.image}" alt="${product.title}" class="product-image"/>
            ${product.isNew ? '<span class="product-badge">নতুন</span>' : ""}
            <div class="wishlist-btn ${product.inWishlist ? 'active':''}" data-id="${product.id}">
              <i class="fas fa-heart"></i>
            </div>
          </div>
          <div class="product-content">
            <div class="product-header">
              <h3 class="product-title">${product.title}</h3>
              <span class="product-price">${formatBDT(product.price)}</span>
            </div>
            <span class="product-category">${categoryMap[product.category] || product.category}</span>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
              <div class="stars">${starsHtml}</div>
              <span class="reviews">(${product.reviews} জন রিভিউ)</span>
            </div>
            <div class="product-footer">
              <div class="product-actions">
                <button class="btn btn-icon" title="দ্রুত দেখুন"><i class="fas fa-eye"></i></button>
                <button class="btn btn-icon" title="তুলনা"><i class="fas fa-exchange-alt"></i></button>
              </div>
              <div style="display:flex;gap:.4rem">
                <button class="btn btn-outline order-btn"><i class="fas fa-bolt"></i> অর্ডার করুন</button>
                <button class="btn btn-primary add-cart"><i class="fas fa-shopping-cart"></i> কার্টে যোগ</button>
              </div>
            </div>
          </div>
        `;
        // Click on card opens order (except when clicking inner buttons)
        card.addEventListener("click", (e)=>{
          if (e.target.closest(".add-cart") || e.target.closest(".btn-icon") || e.target.closest(".wishlist-btn") || e.target.closest(".order-btn")) return;
          openOrder(product.id);
        });
        // Buttons
        card.querySelector(".add-cart").addEventListener("click", (e)=>{ e.stopPropagation(); addToCart(product.id); });
        card.querySelector(".order-btn").addEventListener("click", (e)=>{ e.stopPropagation(); openOrder(product.id); });
        card.querySelector(".wishlist-btn").addEventListener("click", (e)=>{
          e.stopPropagation();
          product.inWishlist = !product.inWishlist;
          e.currentTarget.classList.toggle("active");
        });

        container.appendChild(card);
      });

      renderPagination(list.length);
    }

    // ---------- Cart ----------
    function addToCart(id){
      const item = products.find(p=>p.id===id);
      cart.push({id:item.id, qty:1});
      document.getElementById("cart-count").textContent = `(${cart.length})`;
    }

    // ---------- Event wiring ----------
    document.getElementById("grid-view").addEventListener("click", ()=>{
      currentView = "grid";
      document.getElementById("grid-view").classList.add("active");
      document.getElementById("list-view").classList.remove("active");
      renderProducts();
    });
    document.getElementById("list-view").addEventListener("click", ()=>{
      currentView = "list";
      document.getElementById("list-view").classList.add("active");
      document.getElementById("grid-view").classList.remove("active");
      renderProducts();
    });
    document.getElementById("category-filter").addEventListener("change", (e)=>{
      currentCategory = e.target.value;
      currentPage = 1;
      renderProducts();
    });
    document.getElementById("sort-by").addEventListener("change", (e)=>{
      currentSort = e.target.value;
      renderProducts();
    });
    document.getElementById("search").addEventListener("input", (e)=>{
      currentSearch = e.target.value.toLowerCase();
      currentPage = 1;
      renderProducts();
    });

    // ---------- Order Modal (3-step wizard) ----------
    const overlay = document.getElementById("order-overlay");
    const closeBtn = document.getElementById("order-close");
    const cancelBtn = document.getElementById("cancel-btn");
    const backBtn = document.getElementById("back-btn");
    const nextBtn = document.getElementById("next-btn");
    const stepEls = document.querySelectorAll(".step");

    function setStep(newStep){
      step = newStep;
      // toggle sections
      document.getElementById("step-1").classList.toggle("hidden", step !== 1);
      document.getElementById("step-2").classList.toggle("hidden", step !== 2);
      document.getElementById("step-3").classList.toggle("hidden", step !== 3);
      // stepper UI
      stepEls.forEach(s=>{
        const n = Number(s.dataset.step);
        s.classList.toggle("active", n <= step);
      });
      // buttons
      backBtn.disabled = (step === 1);
      nextBtn.innerHTML = step === 3 ? '<i class="fas fa-check"></i> কনফার্ম' : 'পরবর্তী';
    }

    function openOrder(id){
      selectedProduct = products.find(p=>p.id===id);
      if (!selectedProduct) return;

      // Fill step 1 UI
      document.getElementById("order-image").src = selectedProduct.image;
      document.getElementById("order-title").textContent = selectedProduct.title;
      document.getElementById("order-price").textContent = formatBDT(selectedProduct.price);
      document.getElementById("order-category").textContent = categoryMap[selectedProduct.category] || selectedProduct.category;
      document.getElementById("qty").value = 1;
      document.getElementById("order-note").value = "";

      // Reset step 2 fields
      ["cust-name","cust-phone","cust-city","cust-address"].forEach(id=>document.getElementById(id).value="");
      document.getElementById("delivery").value="standard";
      document.getElementById("payment").value="cod";

      setStep(1);
      overlay.style.display = "flex";
    }

    function closeOrder(){
      overlay.style.display = "none";
      selectedProduct = null;
    }

    // Qty controls
    document.getElementById("qty-inc").addEventListener("click", ()=>{
      const el = document.getElementById("qty");
      el.value = Number(el.value||1) + 1;
    });
    document.getElementById("qty-dec").addEventListener("click", ()=>{
      const el = document.getElementById("qty");
      el.value = Math.max(1, Number(el.value||1) - 1);
    });

    closeBtn.addEventListener("click", closeOrder);
    cancelBtn.addEventListener("click", closeOrder);
    overlay.addEventListener("click", (e)=>{ if(e.target===overlay) closeOrder(); });

    backBtn.addEventListener("click", ()=>{ if(step>1) setStep(step-1); });

    nextBtn.addEventListener("click", ()=>{
      if (step === 1) {
        // proceed
        setStep(2);
      } else if (step === 2) {
        // validate
        const name = document.getElementById("cust-name").value.trim();
        const phone = document.getElementById("cust-phone").value.trim();
        const addr  = document.getElementById("cust-address").value.trim();
        if (!name || !phone || !addr) {
          alert("নাম, মোবাইল ও ঠিকানা পূরণ করুন।");
          return;
        }
        // fill summary
        const qty = Math.max(1, Number(document.getElementById("qty").value||1));
        const unit = selectedProduct.price;
        const subtotal = unit * qty;
        const delivery = document.getElementById("delivery").value === "standard" ? 80 : 150;
        const city = document.getElementById("cust-city").value.trim();
        const payment = document.getElementById("payment").value;

        document.getElementById("sum-title").textContent = selectedProduct.title;
        document.getElementById("sum-unit").textContent = formatBDT(unit);
        document.getElementById("sum-qty").textContent = qty.toLocaleString(bnLocale);
        document.getElementById("sum-subtotal").textContent = formatBDT(subtotal);
        document.getElementById("sum-delivery").textContent = "৳" + delivery.toLocaleString(bnLocale);
        document.getElementById("sum-total").textContent = formatBDT(subtotal + (delivery/usdToBdt)); // delivery is already BDT; adjust:
        // Correct total in BDT:
        document.getElementById("sum-total").textContent = "৳" + Math.round(subtotal*usdToBdt + delivery).toLocaleString(bnLocale);

        document.getElementById("sum-name").textContent = name;
        document.getElementById("sum-phone").textContent = phone;
        document.getElementById("sum-address").textContent = `${addr}${city?(", "+city):""}`;
        document.getElementById("sum-payment").textContent =
          payment==="cod"?"ক্যাশ অন ডেলিভারি":(payment==="bkash"?"বিকাশ":"নগদ");

        setStep(3);
      } else {
        // Confirm order
        const order = {
          productId: selectedProduct.id,
          title: selectedProduct.title,
          unitPriceUSD: selectedProduct.price,
          unitPriceBDT: Math.round(selectedProduct.price*usdToBdt),
          qty: Math.max(1, Number(document.getElementById("qty").value||1)),
          note: document.getElementById("order-note").value.trim(),
          name: document.getElementById("cust-name").value.trim(),
          phone: document.getElementById("cust-phone").value.trim(),
          city: document.getElementById("cust-city").value.trim(),
          address: document.getElementById("cust-address").value.trim(),
          delivery: document.getElementById("delivery").value,
          payment: document.getElementById("payment").value,
        };
        // Demo: show success
        alert("✅ আপনার অর্ডার গ্রহণ করা হয়েছে!\nধন্যবাদ।");
        console.log("ORDER:", order);
        closeOrder();
      }
    });

    // ---------- Init ----------
    renderProducts();
  