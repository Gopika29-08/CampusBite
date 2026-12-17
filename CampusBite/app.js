const foods=[
{id:1,name:"Masala Dosa",desc:"Crispy golden dosa with chutney & sambar",price:65,category:"Meals",emoji:"🥞",tag:"STUDENT FAVOURITE",bg:"#f3dfb9"},
{id:2,name:"Veg Fried Rice",desc:"Wok-tossed rice with fresh vegetables",price:80,category:"Meals",emoji:"🍚",tag:"POPULAR",bg:"#dce9c9"},
{id:3,name:"Veg Sandwich",desc:"Fresh vegetables, cheese & mint spread",price:50,category:"Snacks",emoji:"🥪",tag:"QUICK BITE",bg:"#f4dfcf"},
{id:4,name:"Samosa",desc:"Crispy pastry filled with spiced potato",price:20,category:"Snacks",emoji:"🥟",tag:"JUST ₹20",bg:"#f1dfb4"},
{id:5,name:"Cold Coffee",desc:"Chilled, creamy and refreshing",price:45,category:"Drinks",emoji:"🧋",tag:"CHILLED",bg:"#e3d9ce"},
{id:6,name:"Fresh Lime",desc:"Freshly squeezed lemon cooler",price:25,category:"Drinks",emoji:"🍋",tag:"REFRESHING",bg:"#e6efbd"}
];
let cart=JSON.parse(localStorage.getItem("campusbite-cart")||"{}"),activeCategory="All";
const $=id=>document.getElementById(id);
function renderMenu(){
 const query=$("search").value.toLowerCase();
 const shown=foods.filter(f=>(activeCategory==="All"||f.category===activeCategory)&&(f.name.toLowerCase().includes(query)||f.desc.toLowerCase().includes(query)));
 $("food-grid").innerHTML=shown.length?shown.map(f=>`<article class="food-card"><div class="food-image" style="background:${f.bg}"><span>${f.emoji}</span><label class="food-tag">${f.tag}</label></div><div class="food-info"><h3>${f.name}</h3><p>${f.desc}</p><div class="food-bottom"><span class="price">₹${f.price}</span><button class="add-btn" data-add="${f.id}">＋ Add</button></div></div></article>`).join(""):'<p>No matching food items found.</p>';
}
function persist(){localStorage.setItem("campusbite-cart",JSON.stringify(cart))}
function renderCart(){
 const selected=foods.filter(f=>cart[f.id]>0),count=selected.reduce((s,f)=>s+cart[f.id],0),total=selected.reduce((s,f)=>s+f.price*cart[f.id],0);
 $("top-count").textContent=count;$("cart-count").textContent=count;$("subtotal").textContent="₹"+total;
 $("cart-items").innerHTML=selected.length?selected.map(f=>`<div class="cart-row"><div><b>${f.emoji} ${f.name}</b><small>₹${f.price} each</small></div><div class="qty"><button data-change="${f.id}" data-delta="-1">−</button><b>${cart[f.id]}</b><button data-change="${f.id}" data-delta="1">+</button></div></div>`).join(""):'<div class="empty-cart"><span>🛍️</span><b>Your cart is waiting</b><p>Add something tasty from the menu.</p></div>';
}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function openCart(){$("cart-drawer").classList.add("show");$("overlay").classList.add("show")}
function closeCart(){$("cart-drawer").classList.remove("show");$("overlay").classList.remove("show")}
$("food-grid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);cart[id]=(cart[id]||0)+1;persist();renderCart();toast("Added to your cart!")});
$("cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const id=Number(b.dataset.change);cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];persist();renderCart()});
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("selected",x===b));renderMenu()});
$("search").addEventListener("input",renderMenu);
$("cart-top").addEventListener("click",openCart);$("close-cart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("place-order").addEventListener("click",()=>{const total=foods.reduce((s,f)=>s+f.price*(cart[f.id]||0),0);if(!total){toast("Your cart is empty.");return}cart={};persist();renderCart();closeCart();toast("Your demo order has been placed successfully!")});
renderMenu();renderCart();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.log("Service worker:",err)))}
