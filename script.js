document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // CONTEÚDO DAS 11 LEMBRANÇAS
  // =====================================

  const memories = [
    { title: "Uma lembrança nossa ♡", photo: "", message: "Aqui ficará a primeira cartinha." },
    { title: "Um pedacinho de nós ♡", photo: "", message: "Aqui ficará a segunda cartinha." },
    { title: "Você e eu ♡", photo: "", message: "Aqui ficará a terceira cartinha." },
    { title: "Mais uma lembrança ♡", photo: "", message: "Aqui ficará a quarta cartinha." },
    { title: "Um momento especial ♡", photo: "", message: "Aqui ficará a quinta cartinha." },
    { title: "Com carinho ♡", photo: "", message: "Aqui ficará a sexta cartinha." },
    { title: "Nosso cantinho ♡", photo: "", message: "Aqui ficará a sétima cartinha." },
    { title: "Uma memória querida ♡", photo: "", message: "Aqui ficará a oitava cartinha." },
    { title: "Só nossa ♡", photo: "", message: "Aqui ficará a nona cartinha." },
    { title: "Mais um capítulo ♡", photo: "", message: "Aqui ficará a décima cartinha." },
    { title: "Para guardar ♡", photo: "", message: "Aqui ficará a décima primeira cartinha." }
  ];

  // =====================================
  // CONTEÚDO DOS PRESENTES
  // =====================================

  const gifts = [
    {
      title: "Uma cartinha para você ♡",
      message: "Aqui ficará a sua primeira surpresa."
    },
    {
      title: "Uma surpresa especial 🎁",
      message: "Aqui ficará a sua segunda surpresa."
    },
    {
      title: "Mais uma surpresa ♡",
      message: "Aqui ficará a sua terceira surpresa."
    }
  ];

  // =====================================
  // ELEMENTOS DA JANELA
  // =====================================

  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const closeModal = document.getElementById("closeModal");

  function openModal(title, content) {
    modalTitle.textContent = title;
    modalText.replaceChildren();

    if (typeof content === "string") {
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      modalText.appendChild(paragraph);
    } else {
      modalText.appendChild(content);
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeTheModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  closeModal.addEventListener("click", closeTheModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeTheModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeTheModal();
    }
  });

  // =====================================
  // CLIQUE NAS BOLINHAS DA ÁRVORE
  // =====================================

  document.querySelectorAll(".ornament").forEach((ornament) => {
    ornament.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = Number(ornament.dataset.memory);
      const memory = memories[index];

      if (!memory) return;

      const content = document.createElement("div");

      if (memory.photo.trim() !== "") {
        const image = document.createElement("img");

        image.src = memory.photo;
        image.alt = "Fotografia de uma lembrança";
        image.className = "memory-photo";

        content.appendChild(image);
      }

      const paragraph = document.createElement("p");
      paragraph.textContent = memory.message;

      content.appendChild(paragraph);

      openModal(memory.title, content);
    });
  });

  // =====================================
  // CLIQUE NOS TRÊS PRESENTES
  // =====================================

  document.querySelectorAll(".gift").forEach((gift) => {
    gift.addEventListener("click", () => {
      const index = Number(gift.dataset.gift);
      const selectedGift = gifts[index];

      if (!selectedGift) return;

      openModal(selectedGift.title, selectedGift.message);
    });
  });

  // =====================================
  // PISCA-PISCAS INTERATIVOS
  // =====================================

  const colors = [
    "#e85b61", // vermelho
    "#f3c94e", // amarelo
    "#579de0", // azul
    "#65ad78", // verde
    "#a77bc9"  // roxo
  ];

  document.querySelectorAll(".light").forEach((light) => {
    let colorIndex = 0;

    // Todas começam vermelhas
    light.style.backgroundColor = colors[colorIndex];
    light.style.boxShadow = `0 0 10px ${colors[colorIndex]}`;

    light.addEventListener("click", (event) => {
      event.stopPropagation();

      colorIndex = (colorIndex + 1) % colors.length;

      const selectedColor = colors[colorIndex];

      light.style.backgroundColor = selectedColor;
      light.style.boxShadow = `0 0 12px ${selectedColor}`;
    });
  });

});
