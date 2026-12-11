const products = [
{id:1,name:"Hạt dinh dưỡng cho chó trưởng thành",category:"food-dog",label:"Thức ăn chó",price:185000,oldPrice:210000,weight:"1.5 kg",origin:"Thái Lan",stock:"Còn hàng",rating:4.9,desc:"Thức ăn dạng hạt dành cho chó trưởng thành, cung cấp dưỡng chất cần thiết cho hoạt động hằng ngày. Nên cho ăn theo hướng dẫn trên bao bì và luôn chuẩn bị nước sạch.",image:"images/product-01.jpg"},
{id:2,name:"Thức ăn hạt vị gà cho chó con",category:"food-dog",label:"Thức ăn chó",price:145000,oldPrice:0,weight:"1 kg",origin:"Việt Nam",stock:"Còn hàng",rating:4.8,desc:"Công thức thức ăn dành cho chó con đang phát triển. Hạt nhỏ dễ ăn, phù hợp chia thành nhiều bữa trong ngày.",image:"images/product-02.jpg"},
{id:3,name:"Pate thịt bò cho chó",category:"food-dog",label:"Thức ăn chó",price:28000,oldPrice:32000,weight:"Lon 400 g",origin:"Thái Lan",stock:"Còn hàng",rating:4.7,desc:"Pate mềm thơm vị thịt bò, có thể dùng riêng hoặc kết hợp với thức ăn hạt để làm phong phú bữa ăn.",image:"images/product-03.jpg"},
{id:4,name:"Bánh thưởng huấn luyện cho chó",category:"food-dog",label:"Thức ăn chó",price:59000,oldPrice:0,weight:"200 g",origin:"Việt Nam",stock:"Còn hàng",rating:4.8,desc:"Bánh thưởng kích thước nhỏ, tiện dùng trong quá trình huấn luyện và tạo thói quen tốt cho chó.",image:"images/product-04.jpg"},
{id:5,name:"Hạt dinh dưỡng cho mèo trưởng thành",category:"food-cat",label:"Thức ăn mèo",price:175000,oldPrice:195000,weight:"1.2 kg",origin:"Thái Lan",stock:"Còn hàng",rating:4.9,desc:"Thức ăn hạt dành cho mèo trưởng thành với công thức cân đối, hỗ trợ duy trì thể trạng và năng lượng mỗi ngày.",image:"images/product-05.jpg"},
{id:6,name:"Pate cá ngừ cho mèo",category:"food-cat",label:"Thức ăn mèo",price:25000,oldPrice:0,weight:"Lon 85 g",origin:"Thái Lan",stock:"Còn hàng",rating:4.9,desc:"Pate vị cá ngừ thơm ngon, kết cấu mềm ẩm giúp bữa ăn của mèo thêm hấp dẫn. Điều chỉnh khẩu phần theo cân nặng của bé.",image:"images/product-06.jpg"},
{id:7,name:"Súp thưởng cho mèo",category:"food-cat",label:"Thức ăn mèo",price:39000,oldPrice:45000,weight:"4 gói",origin:"Nhật Bản",stock:"Còn hàng",rating:4.8,desc:"Súp thưởng dạng sệt, có thể dùng làm món thưởng hoặc bổ sung độ ẩm trong khẩu phần ăn.",image:"images/product-07.jpg"},
{id:8,name:"Cỏ mèo sấy khô",category:"food-cat",label:"Thức ăn mèo",price:49000,oldPrice:0,weight:"100 g",origin:"Việt Nam",stock:"Còn hàng",rating:4.6,desc:"Cỏ mèo khô dùng với lượng phù hợp để tạo hoạt động vui chơi và khám phá cho mèo.",image:"images/product-08.jpg"},
{id:9,name:"Bóng cao su nhiều màu",category:"toy",label:"Đồ chơi",price:45000,oldPrice:0,weight:"1 sản phẩm",origin:"Trung Quốc",stock:"Còn hàng",rating:4.7,desc:"Bóng cao su có độ nảy, phù hợp cho các trò chơi tương tác và vận động cùng thú cưng. Chọn kích thước phù hợp để đảm bảo an toàn.",image:"images/product-09.jpg"},
{id:10,name:"Chuột bông đồ chơi cho mèo",category:"toy",label:"Đồ chơi",price:35000,oldPrice:0,weight:"Bộ 2 chiếc",origin:"Việt Nam",stock:"Còn hàng",rating:4.8,desc:"Đồ chơi hình chuột nhỏ giúp kích thích bản năng săn bắt và tạo hoạt động giải trí cho mèo.",image:"images/product-10.jpg"},
{id:11,name:"Cần câu lông vũ cho mèo",category:"toy",label:"Đồ chơi",price:55000,oldPrice:65000,weight:"1 chiếc",origin:"Việt Nam",stock:"Còn hàng",rating:4.9,desc:"Cần câu lông vũ giúp chủ nuôi tương tác và vận động cùng mèo. Nên cất giữ sau khi chơi để tránh bé nhai nuốt phụ kiện.",image:"images/product-11.jpg"},
{id:12,name:"Dây thừng đồ chơi cho chó",category:"toy",label:"Đồ chơi",price:62000,oldPrice:0,weight:"1 chiếc",origin:"Việt Nam",stock:"Còn hàng",rating:4.7,desc:"Đồ chơi dây thừng hỗ trợ trò chơi kéo co và tương tác. Kiểm tra sản phẩm thường xuyên để thay mới khi bị hư hỏng.",image:"images/product-12.jpg"},
{id:13,name:"Lược chải lông thú cưng",category:"care",label:"Chăm sóc",price:69000,oldPrice:79000,weight:"1 chiếc",origin:"Trung Quốc",stock:"Còn hàng",rating:4.8,desc:"Lược chải lông giúp gỡ rối và loại bỏ lông rụng. Chải nhẹ nhàng theo chiều lông mọc, tránh làm tổn thương da thú cưng.",image:"images/product-13.jpg"},
{id:14,name:"Sữa tắm dịu nhẹ cho chó mèo",category:"care",label:"Chăm sóc",price:98000,oldPrice:115000,weight:"Chai 500 ml",origin:"Việt Nam",stock:"Còn hàng",rating:4.7,desc:"Sữa tắm dành cho thú cưng, hỗ trợ làm sạch bụi bẩn và giữ bộ lông thơm tho. Đọc kỹ hướng dẫn sử dụng trước khi dùng.",image:"images/product-14.jpg"},
{id:15,name:"Khăn lau chân thú cưng",category:"care",label:"Chăm sóc",price:39000,oldPrice:0,weight:"Gói 80 tờ",origin:"Việt Nam",stock:"Còn hàng",rating:4.6,desc:"Khăn lau tiện lợi để vệ sinh bàn chân và vùng lông bên ngoài sau khi đi dạo. Tránh tiếp xúc trực tiếp với mắt.",image:"images/product-15.jpg"},
{id:16,name:"Dung dịch vệ sinh tai",category:"care",label:"Chăm sóc",price:85000,oldPrice:0,weight:"Chai 100 ml",origin:"Việt Nam",stock:"Còn hàng",rating:4.6,desc:"Sản phẩm vệ sinh tai dành cho thú cưng. Sử dụng theo hướng dẫn của nhà sản xuất; hỏi bác sĩ thú y nếu tai có dấu hiệu viêm hoặc đau.",image:"images/product-16.jpg"},
{id:17,name:"Vòng cổ vải có chuông",category:"accessory",label:"Phụ kiện",price:65000,oldPrice:75000,weight:"Điều chỉnh kích thước",origin:"Việt Nam",stock:"Còn hàng",rating:4.7,desc:"Vòng cổ vải mềm có khóa điều chỉnh và chuông nhỏ. Đảm bảo độ rộng vừa vặn, không siết cổ thú cưng.",image:"images/product-17.jpg"},
{id:18,name:"Dây dắt chó đi dạo",category:"accessory",label:"Phụ kiện",price:89000,oldPrice:0,weight:"Dài 1.5 m",origin:"Trung Quốc",stock:"Còn hàng",rating:4.8,desc:"Dây dắt chắc chắn, hỗ trợ kiểm soát thú cưng khi đi dạo. Kiểm tra móc khóa trước mỗi lần sử dụng.",image:"images/product-18.jpg"},
{id:19,name:"Bát ăn đôi inox",category:"accessory",label:"Phụ kiện",price:115000,oldPrice:135000,weight:"2 ngăn",origin:"Việt Nam",stock:"Còn hàng",rating:4.9,desc:"Bát ăn đôi với hai ngăn riêng biệt, tiện bố trí thức ăn và nước uống. Vệ sinh bát thường xuyên để đảm bảo sạch sẽ.",image:"images/product-19.jpg"},
{id:20,name:"Túi vận chuyển thú cưng",category:"accessory",label:"Phụ kiện",price:285000,oldPrice:320000,weight:"Size M",origin:"Trung Quốc",stock:"Còn hàng",rating:4.7,desc:"Túi vận chuyển có lưới thông thoáng, phù hợp cho những chuyến đi ngắn. Chọn kích thước vừa với thú cưng.",image:"images/product-20.jpg"},
{id:21,name:"Đệm nằm mềm cho thú cưng",category:"living",label:"Đồ dùng",price:259000,oldPrice:299000,weight:"Size M",origin:"Việt Nam",stock:"Còn hàng",rating:4.8,desc:"Đệm nằm êm ái tạo không gian nghỉ ngơi riêng cho thú cưng. Có thể chọn kích thước theo vóc dáng của bé.",image:"images/product-21.jpg"},
{id:22,name:"Nhà vệ sinh cho mèo",category:"living",label:"Đồ dùng",price:199000,oldPrice:0,weight:"Kích thước tiêu chuẩn",origin:"Trung Quốc",stock:"Còn hàng",rating:4.7,desc:"Khay vệ sinh có thành cao giúp hạn chế cát văng ra ngoài. Đặt ở vị trí yên tĩnh và vệ sinh định kỳ.",image:"images/product-22.jpg"},
{id:23,name:"Nhà cây cào móng mèo",category:"living",label:"Đồ dùng",price:329000,oldPrice:359000,weight:"Cỡ vừa",origin:"Trung Quốc",stock:"Còn hàng",rating:4.9,desc:"Trụ cào móng giúp mèo có nơi vận động và mài móng phù hợp, đồng thời hạn chế việc cào đồ nội thất.",image:"images/product-23.jpg"},
{id:24,name:"Lồng vận chuyển thú cưng",category:"living",label:"Đồ dùng",price:399000,oldPrice:0,weight:"Size M",origin:"Trung Quốc",stock:"Còn hàng",rating:4.8,desc:"Lồng vận chuyển chắc chắn, có khe thông khí và tay cầm. Kiểm tra kích thước và chốt khóa trước khi sử dụng.",image:"images/product-24.jpg"}
];

const money = n => new Intl.NumberFormat("vi-VN").format(n) + "đ";
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem("pawhouseCart") || "[]");

function renderProducts() {
  const keyword = searchInput.value.trim().toLocaleLowerCase("vi");
  let list = products.filter(p => (activeCategory === "all" || p.category === activeCategory) && (p.name.toLocaleLowerCase("vi").includes(keyword) || p.label.toLocaleLowerCase("vi").includes(keyword)));
  if (sortSelect.value === "low") list.sort((a,b)=>a.price-b.price);
  if (sortSelect.value === "high") list.sort((a,b)=>b.price-a.price);
  if (sortSelect.value === "name") list.sort((a,b)=>a.name.localeCompare(b.name,"vi"));
  resultCount.textContent = list.length + " sản phẩm";
  noResults.hidden = list.length !== 0;
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <button class="product-photo" data-detail="${p.id}" aria-label="Xem ${p.name}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.oldPrice ? '<span class="sale-tag">Ưu đãi</span>' : ''}
        <span class="quick-view">Xem chi tiết</span>
      </button>
      <div class="product-info"><small>${p.label.toUpperCase()}</small><h3>${p.name}</h3><div class="rating">★★★★★ <span>${p.rating}</span></div>
        <div class="price-row"><div><b>${money(p.price)}</b>${p.oldPrice ? `<del>${money(p.oldPrice)}</del>` : ''}</div><button class="add-small" data-add="${p.id}" aria-label="Thêm ${p.name} vào giỏ">+</button></div>
      </div>
    </article>`).join("");
}
renderProducts();

document.getElementById("categoryFilters").addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active"); activeCategory = btn.dataset.category; renderProducts();
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

const productModal = document.getElementById("productModal");
const productDetail = document.getElementById("productDetail");
function openProduct(id) {
  const p = products.find(x=>x.id===Number(id)); if(!p) return;
  productDetail.innerHTML = `<div class="detail-image"><img src="${p.image}" alt="${p.name}"></div><div class="detail-copy"><span class="eyebrow">${p.label.toUpperCase()}</span><h2>${p.name}</h2><div class="rating">★★★★★ <span>${p.rating} / 5</span></div><div class="detail-price">${money(p.price)} ${p.oldPrice?`<del>${money(p.oldPrice)}</del>`:""}</div><p>${p.desc}</p><div class="spec-list"><div><span>Khối lượng / Quy cách</span><b>${p.weight}</b></div><div><span>Xuất xứ</span><b>${p.origin}</b></div><div><span>Tình trạng</span><b class="in-stock">● ${p.stock}</b></div></div><div class="detail-actions"><div class="qty-control"><button data-qty-minus>−</button><b id="detailQty">1</b><button data-qty-plus>+</button></div><button class="btn primary" data-detail-add="${p.id}">Thêm vào giỏ hàng 🛒</button></div></div>`;
  productModal.classList.add("show"); document.body.classList.add("no-scroll");
}
productGrid.addEventListener("click", e => {
  const detail=e.target.closest("[data-detail]"), add=e.target.closest("[data-add]");
  if(detail) openProduct(detail.dataset.detail);
  if(add) addToCart(Number(add.dataset.add),1);
});
let detailQuantity=1;
productDetail.addEventListener("click",e=>{
  if(e.target.closest("[data-qty-minus]")){const q=document.getElementById("detailQty");q.textContent=Math.max(1,Number(q.textContent)-1);}
  if(e.target.closest("[data-qty-plus]")){const q=document.getElementById("detailQty");q.textContent=Math.min(99,Number(q.textContent)+1);}
  const add=e.target.closest("[data-detail-add]");
  if(add){addToCart(Number(add.dataset.detailAdd),Number(document.getElementById("detailQty").textContent));closeAll();openCart();}
});

const overlay=document.getElementById("overlay"),cartDrawer=document.getElementById("cartDrawer");
const cartItems=document.getElementById("cartItems"),cartEmpty=document.getElementById("cartEmpty"),cartSummary=document.getElementById("cartSummary");
function saveCart(){localStorage.setItem("pawhouseCart",JSON.stringify(cart));renderCart();}
function addToCart(id,qty=1){const p=products.find(x=>x.id===id);if(!p)return;const found=cart.find(x=>x.id===id);if(found)found.qty=Math.min(99,found.qty+qty);else cart.push({id,qty});saveCart();showToast("Đã thêm sản phẩm vào giỏ hàng!");}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartCount").textContent=count;
  cartItems.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div class="cart-row-info"><b>${p.name}</b><strong>${money(p.price)}</strong><div class="cart-qty"><button data-cart-minus="${p.id}">−</button><span>${item.qty}</span><button data-cart-plus="${p.id}">+</button><button class="remove-item" data-remove="${p.id}">Xóa</button></div></div></div>`}).join("");
  const subtotal=cart.reduce((s,x)=>{const p=products.find(y=>y.id===x.id);return s+(p?p.price*x.qty:0)},0);
  const shipping=subtotal===0||subtotal>=500000?0:30000;
  document.getElementById("subtotal").textContent=money(subtotal);
  document.getElementById("shippingFee").textContent=shipping===0?(subtotal===0?"30.000đ":"Miễn phí"):money(shipping);
  document.getElementById("grandTotal").textContent=money(subtotal+shipping);
  cartEmpty.style.display=count?"none":"flex";cartSummary.style.display=count?"block":"none";
}
cartItems.addEventListener("click",e=>{
 const plus=e.target.closest("[data-cart-plus]"),minus=e.target.closest("[data-cart-minus]"),remove=e.target.closest("[data-remove]");
 if(plus){const x=cart.find(i=>i.id===Number(plus.dataset.cartPlus));if(x)x.qty=Math.min(99,x.qty+1);}
 if(minus){const x=cart.find(i=>i.id===Number(minus.dataset.cartMinus));if(x)x.qty--;cart=cart.filter(i=>i.qty>0);}
 if(remove)cart=cart.filter(i=>i.id!==Number(remove.dataset.remove));
 saveCart();
});
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");document.body.classList.add("no-scroll");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");document.body.classList.remove("no-scroll");}
document.getElementById("openCart").addEventListener("click",openCart);
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeAll));
overlay.addEventListener("click",closeCart);
document.getElementById("continueShopping").addEventListener("click",closeCart);
function closeAll(){closeCart();document.querySelectorAll(".modal.show").forEach(m=>m.classList.remove("show"));document.body.classList.remove("no-scroll");}
renderCart();

const checkoutModal=document.getElementById("checkoutModal");
document.getElementById("checkoutStart").addEventListener("click",()=>{
 if(!cart.length)return;
 closeCart();
 const subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 const shipping=subtotal>=500000?0:30000;
 document.getElementById("checkoutTotal").innerHTML=`<span>Tạm tính: <b>${money(subtotal)}</b></span><span>Vận chuyển: <b>${shipping?money(shipping):"Miễn phí"}</b></span><strong>Tổng thanh toán: ${money(subtotal+shipping)}</strong>`;
 checkoutModal.classList.add("show");document.body.classList.add("no-scroll");
});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("buyerName").value.trim();
 const phone=document.getElementById("buyerPhone").value.trim();
 if(!/^[0-9]{9,11}$/.test(phone)){showToast("Vui lòng nhập số điện thoại hợp lệ.");return;}
 const orderId="PH"+Date.now().toString().slice(-8);
 const method=document.getElementById("paymentMethod").value;
 document.getElementById("successMessage").textContent=`Cảm ơn ${name}! Website đã ghi nhận thao tác đặt hàng minh họa của bạn. Phương thức thanh toán đã chọn: ${method}.`;
 document.getElementById("orderNumber").textContent="MÃ ĐƠN HÀNG: "+orderId;
 cart=[];saveCart();checkoutModal.classList.remove("show");document.getElementById("successModal").classList.add("show");
});
document.getElementById("finishOrder").addEventListener("click",closeAll);

const toast=document.getElementById("toast");let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);}

document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();showToast("Cảm ơn bạn đã gửi lời nhắn đến PawHouse!");e.target.reset();
});
const mobileMenu=document.getElementById("mobileMenu"),mainNav=document.getElementById("mainNav");
mobileMenu.addEventListener("click",()=>mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mainNav.classList.remove("open")));
document.getElementById("backTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
window.addEventListener("scroll",()=>document.getElementById("backTop").classList.toggle("visible",window.scrollY>450));
