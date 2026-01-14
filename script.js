const bookName = document.getElementById("bookName");
const authorName = document.getElementById("authorName");
const addBook = document.getElementById("addBook");
const bookTable = document.getElementById("bookTable");

let books = JSON.parse(localStorage.getItem("books")) || [];

// Load books on refresh
books.forEach((book) => addBookToTable(book.name, book.author));

// Add book
addBook.addEventListener("click", () => {
  const name = bookName.value.trim();
  const author = authorName.value.trim();

  if (name === "" || author === "") {
    alert("Please fill all fields");
    return;
  }

  const book = { name, author };
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));

  addBookToTable(name, author);

  bookName.value = "";
  authorName.value = "";
});

// Create table row
function addBookToTable(name, author) {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${name}</td>
    <td>${author}</td>
    <td><span class="delete-btn">Delete</span></td>
  `;

  bookTable.appendChild(tr);
}

// Delete book (Event Bubbling)
bookTable.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const row = e.target.parentElement.parentElement;
    const bookName = row.children[0].textContent;

    books = books.filter((book) => book.name !== bookName);
    localStorage.setItem("books", JSON.stringify(books));

    row.remove();
  }
});
