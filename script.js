const WHATSAPP = ""; // client ka number yahan: "91XXXXXXXXXX"

const homes = [
  {id:1,name:"Amaltas House",area:"Talwandi",bhk:3,price:85},
  {id:2,name:"Gulmohar Flat",area:"Vigyan Nagar",bhk:2,price:42},
  {id:3,name:"Neem Courtyard Villa",area:"Borkhera",bhk:4,price:140},
  {id:4,name:"Palash Residency",area:"Borkhera",bhk:2,price:36},
  {id:5,name:"Kadamb Corner",area:"Talwandi",bhk:4,price:125},
  {id:6,name:"Ashoka Heights",area:"Vigyan Nagar",bhk:3,price:68}
];
const $ = id => document.getElementById(id);
let saved = [];
try { saved = JSON.parse(localStorage.getItem("saved")) || []; } catch {}

const money = p => p >= 100 ? `₹${(p/100).toFixed(2)} crore` : `₹${p} lakh`;

function render() {
  const list = homes.filter(h =>
    (!$("area").value || h.area === $("area").value) &&
    h.bhk >= +$("bhk").value &&
    h.price <= +$("budget").value &&
    (!$("savedOnly").checked || saved.includes(h.id)));
  $("count").textContent = list.length ? `${list.length} homes found` : "No homes match. Try a higher budget or another area.";
  $("list").innerHTML = list.map(h => `
    <article class="card">
      <h3>${h.name}</h3>
      <p>${h.area}, ${h.bhk} BHK</p>
      <p class="price">${money(h.price)}</p>
      <button data-visit="${h.id}">Book visit</button>
      <button data-save="${h.id}" aria-pressed="${saved.includes(h.id)}">${saved.includes(h.id) ? "Saved ♥" : "Save"}</button>
    </article>`).join("");
}

$("list").addEventListener("click", e => {
  const {save, visit} = e.target.dataset;
  if (save) {
    const id = +save;
    saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    try { localStorage.setItem("saved", JSON.stringify(saved)); } catch {}
    render();
  }
  if (visit) {
    $("message").value = `I want to visit ${homes.find(h => h.id === +visit).name}.`;
    $("contact").scrollIntoView();
  }
});
$("search").addEventListener("submit", e => { e.preventDefault(); render(); $("homes").scrollIntoView(); });
$("savedOnly").addEventListener("change", render);

const steps = [
  {key:"area",q:"Which area do you prefer?",opts:[["Talwandi","Talwandi"],["Vigyan Nagar","Vigyan Nagar"],["Borkhera","Borkhera"],["Any area",""]]},
  {key:"bhk",q:"How many bedrooms do you need?",opts:[["2 or more","2"],["3 or more","3"],["4 or more","4"]]},
  {key:"budget",q:"What is your budget?",opts:[["Up to ₹50 lakh","50"],["Up to ₹90 lakh","90"],["Up to ₹1.5 crore","150"]]}
];
let step = 0;
function quiz() {
  const s = steps[step];
  $("question").textContent = s ? `Step ${step+1} of ${steps.length}: ${s.q}` : "Your matches are shown in Available homes.";
  $("options").innerHTML = (s ? s.opts : [["Start again",""]])
    .map(([t,v]) => `<button data-v="${v}">${t}</button>`).join("");
}
$("options").addEventListener("click", e => {
  if (e.target.dataset.v === undefined) return;
  if (!steps[step]) { step = 0; return quiz(); }
  $(steps[step].key).value = e.target.dataset.v;
  step++;
  quiz();
  if (step === steps.length) { $("savedOnly").checked = false; render(); $("homes").scrollIntoView(); }
});

$("enquiry").addEventListener("submit", e => {
  e.preventDefault();
  if (!WHATSAPP) { $("status").textContent = "Demo mode: add the WhatsApp number in script.js to send enquiries."; return; }
  const text = `Name: ${$("name").value}\nPhone: ${$("phone").value}\n${$("message").value}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

render();
quiz();
