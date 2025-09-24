const postsList = document.getElementById("posts");
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const loading = document.getElementById("loading");

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Fetch & display posts
async function getPosts() {
  postsList.innerHTML = "";
  loading.classList.remove("hidden");

  try {
    const res = await fetch(API_URL + "?_limit=5");
    const posts = await res.json();
    postsList.innerHTML = "";
    posts.forEach((post) => {
      displayPost(post);
    });
  } catch (err) {
    postsList.innerHTML = "<p style='color:red;'>Failed to load posts.</p>";
    console.error(err);
  } finally {
    loading.classList.add("hidden");
  }
}

// Display single post
function displayPost(post) {
  const li = document.createElement("li");
  li.className = "post-item";
  li.setAttribute("data-id", post.id);
  li.innerHTML = `
    <div class="post-header">
      <h3>${post.title}</h3>
      <div class="actions">
        <button class="edit">✏️ Edit</button>
        <button class="delete">🗑 Delete</button>
      </div>
    </div>
    <p>${post.body}</p>
  `;

  // Edit post
  li.querySelector(".edit").addEventListener("click", () => editPost(post, li));

  // Delete post
  li.querySelector(".delete").addEventListener("click", () =>
    deletePost(post.id, li)
  );

  postsList.appendChild(li);
}

// Add new post
postForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newPost = {
    title: titleInput.value,
    body: bodyInput.value,
    userId: 1,
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(newPost),
      headers: { "Content-type": "application/json" },
    });
    const data = await res.json();

    displayPost(data); // show instantly
    postForm.reset();
  } catch (err) {
    console.error("Error creating post:", err);
  }
});

// Edit post
async function editPost(post, li) {
  const newTitle = prompt("Edit Title:", post.title);
  const newBody = prompt("Edit Body:", post.body);

  if (newTitle && newBody) {
    try {
      const res = await fetch(`${API_URL}/${post.id}`, {
        method: "PUT",
        body: JSON.stringify({ ...post, title: newTitle, body: newBody }),
        headers: { "Content-type": "application/json" },
      });
      const updated = await res.json();

      li.querySelector("h3").textContent = updated.title;
      li.querySelector("p").textContent = updated.body;
    } catch (err) {
      console.error("Error updating post:", err);
    }
  }
}

// Delete post
async function deletePost(id, li) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    li.remove(); // remove from DOM
  } catch (err) {
    console.error("Error deleting post:", err);
  }
}

// Init
getPosts();
