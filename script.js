let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

function savePost() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;
  const content = document.getElementById("content").value;
  const postId = document.getElementById("postId").value;

  if (!title || !author || !content) {
    alert("All fields are required!");
    return;
  }

  if (postId) {
    // Edit existing post
    const index = blogs.findIndex(blog => blog.id === postId);
    blogs[index] = { id: postId, title, author, category, content };
  } else {
    // Create new post
    const blog = {
      id: Date.now().toString(),
      title,
      author,
      category,
      content
    };
    blogs.push(blog);
  }

  localStorage.setItem("blogs", JSON.stringify(blogs));
  clearForm();
  displayBlogs();
}

function displayBlogs() {
  const blogList = document.getElementById("blogList");
  blogList.innerHTML = "";

  blogs.forEach(blog => {
    const div = document.createElement("div");
    div.className = "blog-card";

    div.innerHTML = `
      <h3>${blog.title}</h3>
      <div class="blog-meta">
        By ${blog.author} | ${blog.category}
      </div>
      <p>${blog.content}</p>
      <div class="blog-actions">
        <button class="edit" onclick="editPost('${blog.id}')">Edit</button>
        <button class="delete" onclick="deletePost('${blog.id}')">Delete</button>
      </div>
    `;

    blogList.appendChild(div);
  });
}

function editPost(id) {
  const blog = blogs.find(b => b.id === id);

  document.getElementById("postId").value = blog.id;
  document.getElementById("title").value = blog.title;
  document.getElementById("author").value = blog.author;
  document.getElementById("category").value = blog.category;
  document.getElementById("content").value = blog.content;
}

function deletePost(id) {
  blogs = blogs.filter(blog => blog.id !== id);
  localStorage.setItem("blogs", JSON.stringify(blogs));
  displayBlogs();
}

function clearForm() {
  document.getElementById("postId").value = "";
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("content").value = "";
}

displayBlogs();
