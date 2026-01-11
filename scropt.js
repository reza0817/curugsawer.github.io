// LIVE PREVIEW INPUT
    nameInput.addEventListener("input", () => {
      previewName.textContent = nameInput.value || "Nama_Anda";
      previewAvatar.textContent = nameInput.value
        ? nameInput.value.charAt(0).toUpperCase()
        : "A";
    });

    textInput.addEventListener("input", () => {
      previewText.textContent = textInput.value || "Ulasan anda tentang kami..";
    });

    const list = document.querySelector(".testi-list");
    let autoScrollInterval;

    function startAutoScroll() {
      autoScrollInterval = setInterval(() => {
        list.scrollTop += 1;
        if (list.scrollTop >= list.scrollHeight - list.clientHeight) {
          list.scrollTop = 1;
        }
      }, 30);
    }

    function stopAutoScroll() {
      clearInterval(autoScrollInterval);
    }

    list.addEventListener("mouseenter", stopAutoScroll);
    list.addEventListener("mouseleave", startAutoScroll);
    list.addEventListener("touchstart", stopAutoScroll);
    list.addEventListener("wheel", stopAutoScroll);

    startAutoScroll();



    /* STAR */
    let rate = 5;
    document.querySelectorAll(".star").forEach(s => {
      s.onclick = () => {
        rate = s.getAttribute("data");
        document.getElementById("previewStars").textContent = "★".repeat(rate);
        document.querySelectorAll(".star").forEach(x => x.classList.toggle("active", x.getAttribute("data") <= rate));
      }
    });

    let uploadedImg = "";

    imgInput.onchange = () => {
      const file = imgInput.files[0];
      if (!file) return;

      document.getElementById("uploadText").textContent = file.name;

      const reader = new FileReader();
      reader.onload = e => {
        uploadedImg = e.target.result;

        let img = document.querySelector(".preview-img");
        if (!img) {
          img = document.createElement("img");
          img.className = "preview-img";
          document.querySelector(".preview").appendChild(img);
        }
        img.src = uploadedImg;
      };
      reader.readAsDataURL(file);
    };



    function submitTesti() {
      if (!textInput.value) return alert("Isi ulasan dulu bang 😄");

      const card = document.createElement("div");
      card.className = "testi-card";

      card.innerHTML = `
    <div class="testi-head">
      <div class="avatar">${previewAvatar.textContent}</div>
      <div>
        <div class="name">${previewName.textContent}</div>
        <div class="role">${catInput.value}</div>
      </div>
    </div>
    <div class="stars">${"★".repeat(rate)}</div>
    <div class="text">${textInput.value}</div>
    ${uploadedImg ? `<img src="${uploadedImg}" class="testi-img">` : ""}
  `;

      document.getElementById("track").prepend(card);

      // reset
      textInput.value = "";
      imgInput.value = "";
      uploadedImg = "";

      const prevImg = document.querySelector(".preview-img");
      if (prevImg) prevImg.remove();
    }


    document.addEventListener("click", e => {
      const img = e.target.closest(".testi-img");
      if (!img) return;

      const box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = `<img src="${img.src}">`;

      box.onclick = () => box.remove();
      document.body.appendChild(box);
    });
 
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: "0px 0px -80px 0px"
  }
);

document.querySelectorAll("[data-anim]")
  .forEach(el => observer.observe(el));
