const navbarNav = document.querySelector(".navbar-nav");
const menu = document.querySelector("#menu");

if (menu) {
  menu.onclick = (e) => {
    e.preventDefault();
    navbarNav.classList.toggle("active");
  };

  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });
}

// BAGIAN KONTENT
document.addEventListener("DOMContentLoaded", () => {
  const postInput = document.getElementById("post-input");
  const submitPostBtn = document.getElementById("submit-post-btn");
  const postsArea = document.getElementById("posts-area");

  // --- Fungsionalitas "Buat Postingan" ---

  postInput.addEventListener("input", autoResizeTextarea);
  postInput.addEventListener("input", () => {
    if (postInput.value.trim().length > 0) {
      submitPostBtn.style.display = "block";
    } else {
      submitPostBtn.style.display = "none";
    }
  });

  submitPostBtn.addEventListener("click", createNewPost);

  postInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && !e.shiftKey && postInput.value.trim().length > 0) {
      e.preventDefault();
      createNewPost();
    }
  });

  function createNewPost() {
    const postText = postInput.value.trim();
    if (postText === "") return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const formattedTime = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Membuat elemen postingan baru
    const newPostHTML = `
            <div class="post-card card" data-post-id="${Date.now()}">
                <div class="post-header">
                    <div class="avatar avatar-md bg-blue">AS</div>
                    <div class="user-info">
                        <div class="username">Anda (AS)</div>
                        <div class="timestamp">${formattedDate} - ${formattedTime}</div>
                    </div>
                </div>
                <div class="post-content">
                    ${postText
                      .split("\n")
                      .map((p) => `<p>${p}</p>`)
                      .join("")}
                </div>
                
                <div class="comments-section">
                    <div class="comment-count">Belum ada komentar !</div>
                    <div class="comments-list">
                    </div>
                    <div class="comment-input-area">
                        <div class="avatar avatar-sm bg-blue">AS</div>
                        <textarea class="comment-input" rows="1" placeholder="Tulis komentar anda, (enter) untuk mengirim ..."></textarea>
                    </div>
                </div>
            </div>
        `;

    postsArea.insertAdjacentHTML("afterbegin", newPostHTML);

    postInput.value = "";
    submitPostBtn.style.display = "none";

    attachCommentListeners();
  }

  // --- Fungsionalitas Komentar ---

  function attachCommentListeners() {
    document.querySelectorAll(".comment-input").forEach((textarea) => {
      textarea.removeEventListener("keypress", handleCommentKeypress);
      textarea.removeEventListener("input", autoResizeTextarea);

      textarea.addEventListener("keypress", handleCommentKeypress);
      textarea.addEventListener("input", autoResizeTextarea);
    });
  }

  function handleCommentKeypress(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addComment(e.target);
    }
  }

  function autoResizeTextarea(e) {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  }

  function addComment(textareaElement) {
    const commentText = textareaElement.value.trim();
    if (commentText === "") return;

    const commentsList = textareaElement
      .closest(".comments-section")
      .querySelector(".comments-list");
    const commentCountElement = textareaElement
      .closest(".comments-section")
      .querySelector(".comment-count");

    const newCommentHTML = `
            <div class="comment-item">
                <div class="avatar avatar-sm bg-blue">AS</div>
                <div class="comment-body">
                    <span class="comment-username">Anda (AS)</span>
                    <span class="comment-text">${commentText}</span>
                </div>
            </div>
        `;

    commentsList.insertAdjacentHTML("beforeend", newCommentHTML);

    updateCommentCount(commentCountElement);

    textareaElement.value = "";
    textareaElement.style.height = "32px";
  }

  function updateCommentCount(countElement) {
    const commentsList = countElement
      .closest(".comments-section")
      .querySelector(".comments-list");
    const count = commentsList.children.length;

    if (count > 0) {
      countElement.textContent = `${count} Komentar`;
    } else {
      countElement.textContent = "Belum ada komentar !";
    }
  }

  attachCommentListeners();
  updateCommentCount(document.getElementById("default-comment-count"));
});
