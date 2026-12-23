const WHATSAPP = "37400000000"; // placeholder: country code + number, digits only

const button = document.getElementById("locate");
const status = document.getElementById("locate-status");
const send = document.getElementById("locate-send");

function fail() {
  button.disabled = false;
  status.textContent = "Տեղը որոշել չհաջողվեց։ Բրաուզերում թույլատրեք տեղադրության օգտագործումը կամ զանգահարեք։";
}

button.addEventListener("click", () => {
  send.hidden = true;
  if (!navigator.geolocation) return fail();
  button.disabled = true;
  status.textContent = "Որոշում ենք ձեր տեղը…";
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    const map = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
    send.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Ինձ էվակուատոր է պետք։ Ես այստեղ եմ՝ " + map)}`;
    button.disabled = false;
    status.textContent = "Ձեր տեղը գտնված է։";
    send.hidden = false;
  }, fail, { enableHighAccuracy: true, timeout: 15000 });
});

// Stop the moving road while it is scrolled out of view, to save phone battery
const scene = document.querySelector(".scene");
new IntersectionObserver(([entry]) => scene.classList.toggle("paused", !entry.isIntersecting)).observe(scene);
