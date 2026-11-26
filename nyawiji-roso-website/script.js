const initialMenu=[
{id:1,name:"Kentang Goreng",category:"Cemilan",price:12000,image:"kentang-goreng.jpg",desc:"Makanan yang cocok untuk teman ngobrol dilengkapi saus bangkok nikmat."},
{id:2,name:"Mix Platter",category:"Cemilan",price:15000,image:"mix-platter.jpg",desc:"Nikmati kelezatan beragam rasa dalam satu piring! Mix Platter kami menghadirkan kombinasi sempurna."},
{id:3,name:"Nugget Kriuk",category:"Cemilan",price:8000,image:"nugget-kriuk.jpg",desc:"Ekstra crispy menggunakan premium breadcrumbs berkualitas tinggi."},
{id:4,name:"Pisang Coklat",category:"Cemilan",price:10000,image:"pisang-coklat.jpg",desc:"Pisang raja atau pisang uli pilihan yang matang sempurna."},
{id:5,name:"Roti Maryam",category:"Cemilan",price:10000,image:"roti-maryam.jpg",desc:"Roti maryam homemade yang gurih, empuk dan berlapis."},
{id:6,name:"Americano (hot/ice)",category:"Minuman",price:15000,image:"americano.jpg",desc:"Espresso dengan tambahan air."},
{id:7,name:"Aren Shake",category:"Minuman",price:10000,image:"aren-shake.jpg",desc:"Susu segar kocok dengan gula aren."},
{id:8,name:"Black Tea (hot/ice)",category:"Minuman",price:5000,image:"black-tea.jpg",desc:"Teh hitam orisinal."},
{id:9,name:"Butterscotch",category:"Minuman",price:15000,image:"butterscotch.jpg",desc:"Es kopi susu rasa butterscotch."},
{id:10,name:"Caramell",category:"Minuman",price:15000,image:"caramell.jpg",desc:"Es kopi susu dengan sirup karamel."}
];
const money=n=>"Rp "+Number(n).toLocaleString("id-ID");
let menu=JSON.parse(localStorage.getItem("nyawijiMenu")||"null")||initialMenu;
let reviews=JSON.parse(localStorage.getItem("nyawijiReviews")||"null")||[
{name:"alifff",rating:4,message:"nyaman banget tempatnya buat nongkrong",date:"01 October 2026, 16:50"},
{name:"Tamu Nyawiji",rating:5,message:"Sajian lezat dan suasananya nyaman.",date:"28 September 2026"}
];
const transactions=[{id:7,name:"alif",date:"01 Oct 2026, 16:51",price:12000},{id:6,name:"Shafa",date:"01 Oct 2026, 13:46",price:18000},{id:5,name:"budi",date:"01 Oct 2026, 13:28",price:15000},{id:4,name:"eni",date:"01 Oct 2026, 13:18",price:15000}];
const grid=document.getElementById("menuGrid"), adminProducts=document.getElementById("adminProducts");
function saveMenu(){localStorage.setItem("nyawijiMenu",JSON.stringify(menu))}
function renderMenu(filter="Semua"){
 const shown=menu.filter(x=>filter==="Semua"||x.category===filter);
 document.getElementById("resultCount").textContent=`${shown.length} pilihan untuk menemani harimu`;
 grid.innerHTML=shown.map(x=>`<article class="menu-card"><img src="assets/${x.image}" alt="${x.name}"><p class="category">${x.category.toUpperCase()}</p><h3>${x.name}</h3><div class="price">${money(x.price)}</div><button class="detail-link" data-detail="${x.id}">Lihat detail →</button></article>`).join("");
 grid.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>showDetail(+b.dataset.detail));
}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.filter)});
function renderReviews(){document.getElementById("reviewList").innerHTML=reviews.map(r=>`<article class="review-card"><div class="review-top"><strong>${escapeHTML(r.name)}</strong><span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</span></div><p>“${escapeHTML(r.message)}”</p><small>${r.date}</small></article>`).join("")}
function renderAdmin(){
 adminProducts.innerHTML=menu.map(x=>`<article class="admin-product"><div class="admin-product-top"><img src="assets/${x.image}" alt=""><div><span class="category">${x.category.toUpperCase()}</span><h3>${escapeHTML(x.name)}</h3><strong class="price">${money(x.price)}</strong></div></div><div class="admin-actions"><button data-edit="${x.id}">Edit</button><button class="delete" data-delete="${x.id}">Hapus</button></div></article>`).join("");
 adminProducts.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editMenu(+b.dataset.edit));
 adminProducts.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>confirmDelete(+b.dataset.delete));
 document.getElementById("itemTotal").textContent=menu.length;
}
document.getElementById("transactions").innerHTML=transactions.map(t=>`<article class="transaction"><div class="transaction-head"><strong>#${t.id} ${t.name}</strong><span class="status">Selesai</span></div><p>${t.date}</p><strong>${money(t.price)}</strong></article>`).join("");
const backdrop=document.getElementById("modalBackdrop"),content=document.getElementById("modalContent");
function openModal(html){content.innerHTML=html;backdrop.classList.add("show")}
function closeModal(){backdrop.classList.remove("show")}
document.getElementById("modalClose").onclick=closeModal;
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
function showDetail(id){const x=menu.find(m=>m.id===id);if(!x)return;openModal(`<p class="eyebrow">DETAIL MENU</p><img class="detail-image" src="assets/${x.image}" alt="${x.name}"><p class="eyebrow">${x.category.toUpperCase()}</p><h2 id="modalTitle">${escapeHTML(x.name)}</h2><p class="muted">${escapeHTML(x.desc)}</p><p class="price">${money(x.price)}</p><button class="btn primary wide" id="backMenu">Kembali ke Menu</button>`);document.getElementById("backMenu").onclick=closeModal}
function editMenu(id){const x=menu.find(m=>m.id===id);if(!x)return;openModal(`<p class="eyebrow">EDIT MENU</p><h2 id="modalTitle">${escapeHTML(x.name)}</h2><form id="menuForm" class="menu-form"><label>Nama Menu<input name="name" required value="${escapeAttr(x.name)}"></label><label>Kategori<select name="category"><option ${x.category==="Cemilan"?"selected":""}>Cemilan</option><option ${x.category==="Minuman"?"selected":""}>Minuman</option><option ${x.category==="Makanan"?"selected":""}>Makanan</option></select></label><label>Harga (angka)<input name="price" type="number" min="0" required value="${x.price}"></label><label>Deskripsi<textarea name="desc" rows="3">${escapeHTML(x.desc)}</textarea></label><div class="modal-buttons"><button class="btn primary" type="submit">Simpan Perubahan</button><button class="danger-btn" type="button" id="cancelEdit">Batal</button></div></form>`);document.getElementById("cancelEdit").onclick=closeModal;document.getElementById("menuForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);x.name=f.get("name").trim();x.category=f.get("category");x.price=+f.get("price");x.desc=f.get("desc");saveMenu();renderAll();closeModal()}}
function confirmDelete(id){const x=menu.find(m=>m.id===id);if(!x)return;openModal(`<p class="eyebrow">HAPUS MENU</p><h2 id="modalTitle">Hapus ${escapeHTML(x.name)}?</h2><p class="muted">Produk ini akan dihapus dari daftar menu. Anda dapat membatalkan sebelum mengonfirmasi.</p><div class="modal-buttons"><button class="danger-btn" id="yesDelete">Ya, Hapus Menu</button><button class="btn primary" id="noDelete">Batal</button></div>`);document.getElementById("noDelete").onclick=closeModal;document.getElementById("yesDelete").onclick=()=>{menu=menu.filter(m=>m.id!==id);saveMenu();renderAll();closeModal()}}
document.getElementById("addMenuBtn").onclick=()=>{openModal(`<p class="eyebrow">TAMBAH MENU</p><h2 id="modalTitle">Menu Baru</h2><form id="menuForm" class="menu-form"><label>Nama Menu<input name="name" required placeholder="Masukkan nama menu"></label><label>Kategori<select name="category"><option>Cemilan</option><option>Minuman</option><option>Makanan</option></select></label><label>Harga (angka)<input name="price" type="number" min="0" required placeholder="Contoh: 12000"></label><label>Nama file foto (opsional)<input name="image" placeholder="contoh: menu-baru.jpg"></label><label>Deskripsi<textarea name="desc" rows="3" placeholder="Deskripsi menu"></textarea></label><div class="modal-buttons"><button class="btn primary" type="submit">Tambah Menu</button><button class="danger-btn" type="button" id="cancelEdit">Batal</button></div></form>`);document.getElementById("cancelEdit").onclick=closeModal;document.getElementById("menuForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);menu.push({id:Date.now(),name:f.get("name").trim(),category:f.get("category"),price:+f.get("price"),image:(f.get("image")||"").trim()||"kentang-goreng.jpg",desc:f.get("desc")||"Menu pilihan Nyawiji Roso."});saveMenu();renderAll();closeModal()}}
document.getElementById("reviewForm").onsubmit=e=>{e.preventDefault();const name=document.getElementById("reviewName").value.trim(),message=document.getElementById("reviewMessage").value.trim(),rating=+document.getElementById("reviewRating").value;if(!name||!message)return;reviews.unshift({name,message,rating,date:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"})});localStorage.setItem("nyawijiReviews",JSON.stringify(reviews));renderReviews();e.target.reset();document.getElementById("reviewFeedback").textContent="Terima kasih! Ulasan Anda berhasil dikirim.";};
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s){return escapeHTML(s)}
function renderAll(){renderMenu(document.querySelector(".filter.active").dataset.filter);renderAdmin();renderReviews()}
renderAll();
const toggle=document.getElementById("menuToggle"),mobile=document.getElementById("mobileMenu");toggle.onclick=()=>mobile.classList.toggle("open");mobile.querySelectorAll("a").forEach(a=>a.onclick=()=>mobile.classList.remove("open"));
