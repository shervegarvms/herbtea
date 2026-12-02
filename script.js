const products = [
 {id:"tulsi",name:"Tulsi Ginger",tag:"WARM & SPICY",emoji:"🍃",price:249,ingredients:["tulsi","ginger"],taste:"spicy",purposes:["daily","warm"],times:["morning","afternoon"],desc:"A familiar herbal pairing with a warming ginger note."},
 {id:"golden",name:"Golden Turmeric",tag:"EARTHY & WARM",emoji:"🌼",price:279,ingredients:["turmeric","cinnamon","ginger"],taste:"earthy",purposes:["warm","daily"],times:["morning","evening"],desc:"Turmeric, cinnamon and ginger in an earthy, gently spiced blend."},
 {id:"mint",name:"Mint Lemongrass",tag:"FRESH & BRIGHT",emoji:"🌿",price:229,ingredients:["mint","lemongrass"],taste:"fresh",purposes:["refresh","daily"],times:["morning","afternoon"],desc:"A bright, fresh-tasting combination of mint and lemongrass."},
 {id:"chamomile",name:"Chamomile Calm",tag:"MILD & FLORAL",emoji:"🌸",price:299,ingredients:["chamomile"],taste:"mild",purposes:["calm"],times:["evening","night"],desc:"A delicate floral infusion for a quiet evening ritual."},
 {id:"fennel",name:"Fennel Ginger",tag:"AROMATIC & SPICY",emoji:"🫚",price:239,ingredients:["ginger","fennel"],taste:"spicy",purposes:["digest","warm"],times:["afternoon","evening"],desc:"An aromatic, gently warming blend often enjoyed after meals."},
 {id:"citrus",name:"Citrus Tulsi",tag:"BRIGHT & HERBAL",emoji:"🍋",price:259,ingredients:["tulsi","lemongrass"],taste:"citrus",purposes:["refresh","daily"],times:["morning","afternoon"],desc:"A lively herbal cup with a light citrus-like aroma."}
];
const productGrid=document.getElementById("productGrid");
const cart=JSON.parse(localStorage.getItem("herbalTeaCart")||"[]");
function renderProducts(){productGrid.innerHTML=products.map(p=>`<article class="product-card"><div class="product-art">${p.emoji}</div><div class="product-info"><span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">₹${p.price}</span><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div></div></article>`).join("");}
function scoreProduct(p,answers){let score=0;if(answers.purpose!=="any"&&p.purposes.includes(answers.purpose))score+=3;if(answers.taste!=="any"&&p.taste===answers.taste)score+=3;if(answers.ingredient!=="any"&&p.ingredients.includes(answers.ingredient))score+=4;if(answers.time!=="any"&&p.times.includes(answers.time))score+=2;return score;}
document.getElementById("teaQuiz").addEventListener("submit",e=>{e.preventDefault();const a={purpose:purpose.value,taste:taste.value,ingredient:ingredient.value,time:time.value};const ranked=products.map(p=>({...p,score:scoreProduct(p,a)})).sort((x,y)=>y.score-x.score).slice(0,3);const box=document.getElementById("recommendations");box.innerHTML=ranked.map((p,i)=>`<article class="recommendation show"><span class="rank">${i===0?"BEST MATCH":`MATCH ${i+1}`}</span><h3>${p.emoji} ${p.name}</h3><p>${p.desc}</p><button data-add="${p.id}">Add to bag · ₹${p.price} →</button></article>`).join("");box.scrollIntoView({behavior:"smooth",block:"nearest"});});
function saveCart(){localStorage.setItem("herbalTeaCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your tea bag.");}
function renderCart(){document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);const holder=document.getElementById("cartItems");holder.innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-item"><div><strong>${p.name}</strong><small>₹${p.price} × ${x.qty}</small></div><div><strong>₹${p.price*x.qty}</strong><button class="remove-item" data-remove="${p.id}">Remove</button></div></div>`}).join(""):'<p style="color:#899389;font-size:12px">Your bag is waiting for a lovely blend.</p>';document.getElementById("cartSubtotal").textContent="₹"+cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);}
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);const remove=e.target.closest("[data-remove]");if(remove){const i=cart.findIndex(x=>x.id===remove.dataset.remove);if(i>-1)cart.splice(i,1);saveCart();}});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("cartOverlay");function openCart(){drawer.classList.add("open");overlay.classList.add("open")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open")}document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkoutBtn").onclick=()=>showToast("Demo only: connect a payment/checkout service to accept orders.");
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
const chatForm=document.getElementById("chatForm"),chatInput=document.getElementById("chatInput"),chatMessages=document.getElementById("chatMessages");
const chatHistory=[];
function addChatMessage(role,text){const el=document.createElement("div");el.className=role==="user"?"user-message":"bot-message";el.textContent=text;chatMessages.appendChild(el);chatMessages.scrollTop=chatMessages.scrollHeight;return el;}
chatForm.addEventListener("submit",async e=>{
 e.preventDefault();const question=chatInput.value.trim();if(!question)return;
 chatInput.value="";addChatMessage("user",question);chatHistory.push({role:"user",content:question});
 const pending=addChatMessage("assistant","Thinking… 🌿");
 const sendButton=chatForm.querySelector("button");sendButton.disabled=true;
 try{
  const response=await fetch("/.netlify/functions/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:chatHistory.slice(-12)})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"The tea assistant is temporarily unavailable.");
  pending.textContent=data.reply;chatHistory.push({role:"assistant",content:data.reply});
 }catch(error){pending.textContent=error.message.includes("Failed to fetch")?"I can't reach the chat service. Please open the deployed Netlify website and check that the function and API key are configured.":error.message;}
 finally{sendButton.disabled=false;chatMessages.scrollTop=chatMessages.scrollHeight;}
});
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();renderCart();
