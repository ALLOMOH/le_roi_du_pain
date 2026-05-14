  
    const products = [
      { id: 1, name: 'Pain artisanal Maison', description: 'Pain de campagne dore, mie moelleuse et croute croustillante.', price: 1800, category: 'Pain', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85' },
      { id: 2, name: 'Baguette tradition', description: 'Baguette fraiche, cuisson du matin, ideale pour le petit-dejeuner.', price: 900, category: 'Pain', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85' },
      { id: 3, name: 'Croissant pur beurre', description: 'Feuilletage leger, beurre fin et belle couleur doree.', price: 1200, category: 'Viennoiserie', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85' },
      { id: 4, name: 'Paris-Brest', description: 'Pate a choux, creme pralinee noisette, finition maison.', price: 4500, category: 'Signature', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85' },
      { id: 5, name: 'Tarte aux fruits', description: 'Fruits frais, creme legere a la vanille et pate sablee.', price: 4200, category: 'Tartes', image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=85' },
      { id: 6, name: 'Eclair chocolat', description: 'Creme chocolat noir, glacage brillant, format gourmand.', price: 2800, category: 'Classiques', image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85' }
    ];

    const galleryImages = [
      { label: 'Pain chaud du matin', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Baguettes tradition', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Croissants dores', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Tarte maison', image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Dessert raffine', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Selection gourmande', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=85' },
      { label: 'Gateau artisanal', image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=1000&q=85' },
      { label: 'Pause cafe sucree', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=1000&q=85' }
    ];

    let cart = [];

    const loader = document.getElementById('loader');
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const cartBtn = document.getElementById('cartBtn');
    const closeCartBtn = document.getElementById('closeCart');
    const cartPanel = document.getElementById('cartPanel');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => loader.classList.add('hidden'), 900);
      renderProducts();
      renderGallery();
      updateCartUI();
      initScrollAnimations();
      return removeEventListener('DOMContentLoaded', arguments.callee);
    });

    window.addEventListener('scroll', () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.style.transform = `scaleX(${Math.min(window.scrollY / docHeight, 1)})`;
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('opacity-0');
      mobileMenu.classList.toggle('invisible');
    });

    function openCart() {
      cartPanel.classList.add('open');
      cartOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeCart() {
      cartPanel.classList.remove('open');
      cartOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function renderProducts() {
      document.getElementById('productsGrid').innerHTML = products.map(product => `
        <article class="product-card reveal">
          <div class="aspect-[4/3] overflow-hidden">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </div>
          <div class="p-6">
            <p class="eyebrow mb-2">${product.category}</p>
            <h3 class="font-display text-3xl font-bold">${product.name}</h3>
            <p class="mt-3 min-h-14 text-sm leading-6 text-cocoa">${product.description}</p>
            <div class="mt-5 flex items-center justify-between gap-3">
              <span class="font-display text-3xl font-bold text-gold">${product.price.toLocaleString()} FCFA</span>
              <button class="btn-primary px-4 py-2 text-sm" onclick="addToCart(${product.id})">Ajouter</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    function renderGallery() {
      document.getElementById('galleryGrid').innerHTML = galleryImages.map(item => `
        <figure class="gallery-item reveal">
          <img src="${item.image}" alt="${item.label}" loading="lazy">
          <figcaption class="gallery-caption">${item.label}</figcaption>
        </figure>
      `).join('');
    }

    function addToCart(productId) {
      const product = products.find(item => item.id === productId);
      const existingItem = cart.find(item => item.id === productId);
      if (existingItem) existingItem.quantity += 1;
      else cart.push({ ...product, quantity: 1 });
      updateCartUI();
    }

    function updateQuantity(productId, delta) {
      const item = cart.find(entry => entry.id === productId);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== productId);
      updateCartUI();
    }

    function removeFromCart(productId) {
      cart = cart.filter(item => item.id !== productId);
      updateCartUI();
    }

    function updateCartUI() {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      cartCount.textContent = totalItems;
      cartCount.classList.toggle('hidden', totalItems === 0);
      cartCount.classList.toggle('grid', totalItems > 0);
      cartTotal.textContent = `${totalPrice.toLocaleString()} FCFA`;

      if (cart.length === 0) {
        cartItems.innerHTML = '<div class="py-16 text-center text-cocoa">Votre panier est vide</div>';
        return;
      }

      cartItems.innerHTML = cart.map(item => `
        <div class="flex gap-4 border-b border-[#E7D7C8] py-4">
          <img class="h-20 w-20 flex-none rounded-lg object-cover" src="${item.image}" alt="${item.name}">
          <div class="min-w-0 flex-1">
            <h3 class="font-bold">${item.name}</h3>
            <p class="font-display text-xl text-gold">${item.price.toLocaleString()} FCFA</p>
            <div class="mt-2 flex items-center gap-3">
              <button class="h-8 w-8 rounded bg-linen font-bold" onclick="updateQuantity(${item.id}, -1)">-</button>
              <span>${item.quantity}</span>
              <button class="h-8 w-8 rounded bg-linen font-bold" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="self-start text-cocoa" onclick="removeFromCart(${item.id})" aria-label="Supprimer ${item.name}">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      `).join('');
    }

    function checkout() {
      if (cart.length === 0) {
        alert('Votre panier est vide!');
        return;
      }
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const lines = cart.map(item => `- ${item.name} x${item.quantity} (${(item.price * item.quantity).toLocaleString()} FCFA)`).join('\n');
      const message = `Bonjour Maison Deeya! Je souhaite commander:\n\n${lines}\n\nTotal: ${total.toLocaleString()} FCFA`;
      window.open(`https://wa.me/2250704750954?text=${encodeURIComponent(message)}`, '_blank');
    }

    function scrollToSection(id) {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    function initScrollAnimations() {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      }, { threshold: .12, rootMargin: '0px 0px -50px 0px' });
      document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    }


