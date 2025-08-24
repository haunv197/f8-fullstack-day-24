let isDragging = false;
let startX = 0;
let touchX = 0;

const wrap = document.querySelector(".users");
const sad = document.querySelector(".sad");
const happy = document.querySelector(".happy");

const users = [
  {
    name: "Nguyen Van Son",
    age: 21,
    image: "./image/image-1.jpg",
  },
  {
    name: "Vu Quoc Dung",
    age: 26,
    image: "./image/image-2.jpg",
  },
  {
    name: "Hau Nguyen Van",
    age: 28,
    image: "./image/image-3.jpg",
  },
  {
    name: "Oanh Doan",
    age: 24,
    image: "./image/image-4.jpg",
  },
  {
    name: "Son Dang",
    age: 32,
    image: "./image/image-5.jpg",
  },
];

function renderUsers(users) {
  const usersElement = document.querySelector(".users");
  const userItem = users
    .map((user) => {
      return `
    <div class="user" style="opacity:0">
      <img src="${user.image}" alt="${user.name}"  draggable="false">
      <h3>${user.name}, ${user.age}</h3>
    </div>`;
    })
    .join("");
  usersElement.innerHTML = userItem;

  const imgs = usersElement.querySelectorAll("img");
  let loaded = 0;
  imgs.forEach((img) => {
    img.onload = () => {
      loaded++;
      if (loaded === imgs.length) {
        usersElement
          .querySelectorAll(".user")
          .forEach((el) => (el.style.opacity = 1));
      }
    };
  });
}

renderUsers(users);

function handleMouseDown(e) {
  const lastCard = wrap.querySelector(".user:last-child");
  if (!lastCard) return;
  if (!lastCard.contains(e.target)) return;

  isDragging = true;
  startX = e.clientX ?? e.touches[0].clientX;

  lastCard.style.transition = "none";
}

function handleMouseMove(e) {
  if (!isDragging) return;
  const lastCard = wrap.querySelector(".user:last-child");
  if (!lastCard) return;

  touchX = e.clientX ?? e.touches[0].clientX;
  const dx = touchX - startX;
  lastCard.style.transform = `translateX(${dx}px) rotate(${dx * 0.1}deg)`;
  if (dx > 0) {
    lastCard.classList.add("happy");
    lastCard.classList.remove("sad");

    happy.classList.add("active");
    sad.classList.remove("active");
  } else if (dx < 0) {
    lastCard.classList.add("sad");
    lastCard.classList.remove("happy");

    happy.classList.remove("active");
    sad.classList.add("active");
  }
  lastCard.style.opacity = (50 - Math.abs(dx) / 2) * 0.05;
}

function handleMouseUp(e) {
  if (!isDragging) return;
  isDragging = false;

  const lastCard = wrap.querySelector(".user:last-child");
  if (!lastCard) return;

  if (touchX == 0) {
    return;
  }
  const dx = touchX - startX;

  happy.classList.remove("active");
  sad.classList.remove("active");

  lastCard.classList.remove("happy", "sad");

  if (Math.abs(dx) <= 100) {
    lastCard.style.transition = "0.3s";
    lastCard.style.transform = `translateX(0) rotate(0deg)`;
    lastCard.style.opacity = 1;
  } else {
    users.pop(); // loại phần tử cuối trong mảng
    lastCard.remove();
    // renderUsers(users); // render lại — KHÔNG cần gắn lại event
  }
}

// chỉ cho kéo card cuối cùng
wrap.addEventListener("mousedown", handleMouseDown);
wrap.addEventListener("touchstart", handleMouseDown);

document.addEventListener("mousemove", handleMouseMove);
document.addEventListener("touchmove", handleMouseMove);

document.addEventListener("mouseup", handleMouseUp);
document.addEventListener("touchend", handleMouseUp);
