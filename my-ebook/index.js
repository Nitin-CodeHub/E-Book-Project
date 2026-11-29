// Reading list functionality
let readingList = JSON.parse(localStorage.getItem("bookverse-reading-list") || "[]");
let books = JSON.parse(localStorage.getItem("bookverse-books") || "null") || [
  {
    id: 1,
    title: "Object Oriented Programing With Java",
    author: "BookVerse community",
    genre: "programming",
    format: "pdf",
    cover:
      "https://tse2.mm.bing.net/th/id/OIP._Lm_T3scKhVEVFC54gcRxwHaE8?pid=Api&P=0&h=180",
    rating: 4.8,
    description: "A book that can learn Java with full understanding.",
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    genre: "fiction",
    format: "pdf",
    cover:
      "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=200&h=300&fit=crop",
    rating: 4.7,
    description:
      "A dystopian social science fiction novel and cautionary tale.",
  },
  {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "non-fiction",
    format: "epub",
    cover:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=300&fit=crop",
    rating: 4.6,
    description:
      "Timeless lessons on wealth, greed, and happiness from one of the greatest writers in finance.",
  },
  {
    id: 4,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "mystery",
    format: "epub",
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=300&fit=crop",
    rating: 4.3,
    description:
      "A woman's act of violence against her husband and her refusal to speak.",
  },
  {
    id: 5,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    genre: "romance",
    format: "epub",
    cover:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=300&fit=crop",
    rating: 4.9,
    description:
      "A reclusive Hollywood icon finally tells her story to a young journalist.",
  },
  {
    id: 6,
    title: "Dune",
    author: "Frank Herbert",
    genre: "sci-fi",
    format: "pdf",
    cover:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=300&fit=crop",
    rating: 4.5,
    description:
      "Epic science fiction novel set in the distant future amidst a feudal interstellar society.",
  },
  {
    id: 7,
    title: "Steve Jobs",
    author: "Walter Isaacson",
    genre: "biography",
    format: "epub",
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=300&fit=crop",
    rating: 4.4,
    description:
      "The exclusive biography of Steve Jobs based on extensive interviews.",
  },
  {
    id: 8,
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "fiction",
    format: "audiobook",
    cover:
      "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=200&h=300&fit=crop",
    rating: 4.2,
    description:
      "A magical novel about all the choices that go into a life well lived.",
  },
];

// Navigation functionality
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth",
  });
}

// Library search, sorting and filtering
let activeGenre = "", activeFormat = "", activeAuthorQuery = "", activeSearchQuery = "", activeSort = "featured";
function getVisibleBooks() {
  let result = books.filter(book => {
    const text = [book.title, book.author, book.genre, book.description].join(" ").toLowerCase();
    return (!activeSearchQuery || text.includes(activeSearchQuery)) && (!activeGenre || book.genre === activeGenre) && (!activeFormat || book.format === activeFormat) && (!activeAuthorQuery || (book.author || "").toLowerCase().includes(activeAuthorQuery));
  });
  if (activeSort === "title-asc") result.sort((a,b)=>(a.title||"").localeCompare(b.title||""));
  if (activeSort === "rating-desc") result.sort((a,b)=>(Number(b.rating)||0)-(Number(a.rating)||0));
  if (activeSort === "newest") result.sort((a,b)=>(Number(b.id)||0)-(Number(a.id)||0));
  return result;
}
function applyLibraryFilters() { displayBooks(getVisibleBooks()); }
function searchBooks() { activeSearchQuery=document.getElementById("book-search").value.trim().toLowerCase(); applyLibraryFilters(); scrollToSection("library"); }
function filterByCategory(category) { activeGenre=category; const select=document.getElementById("genre-filter"); if(select)select.value=category; applyLibraryFilters(); scrollToSection("library"); }
function displayBooks(booksToShow = books) {
  const grid=document.getElementById("books-grid"), count=document.getElementById("book-results-count"); if(!grid)return;
  grid.innerHTML=""; if(count)count.textContent=booksToShow.length+" "+(booksToShow.length===1?"book":"books");
  if(!booksToShow.length){grid.innerHTML='<p class="empty-state">No books found. Try changing your search or filters.</p>';return;}
  booksToShow.forEach(book=>{
    const card=document.createElement("article"); card.className="book-card grid-item";
    const cover=escapeHTML(safeExternalUrl(book.cover)||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop");
    const title=escapeHTML(book.title), author=escapeHTML(book.author), genre=escapeHTML((book.genre||"other").replace(/-/g," ")), description=escapeHTML(book.description||"Discover this title in BookVerse."), store=book.accessType==="store";
    card.innerHTML='<div class="book-cover-wrap"><img loading="lazy" src="'+cover+'" alt="Cover of '+title+'"><span class="book-access-badge '+(store?"store":"free")+'">'+(store?"Store":"Free")+'</span></div><div class="book-info"><p class="book-genre-label">'+genre+'</p><h3>'+title+'</h3><p class="author">by '+author+'</p><div class="rating">★ '+(Number(book.rating)||"New")+'</div><p class="description">'+description+'</p><div class="book-actions"><button class="read-btn details-btn" type="button">View details</button><button class="read-btn add-list-btn" type="button">+ Reading list</button></div></div>';
    card.querySelector(".details-btn").addEventListener("click",()=>openBookDetails(book.id));
    card.querySelector(".add-list-btn").addEventListener("click",()=>addToReadingList(book.title,book.author)); grid.appendChild(card);
  });
}
function safeExternalUrl(value) {
  try { const url = new URL(value, window.location.href); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; }
  catch (error) { return ""; }
}

function openBookDetails(id) {
  const book=books.find(item=>Number(item.id)===Number(id)); if(!book)return;
  const store=book.accessType==="store";
  const action=store?(book.buyUrl?'<a class="detail-primary" href="'+escapeHTML(safeExternalUrl(book.buyUrl))+'" target="_blank" rel="noopener noreferrer">Buy this book <i class="fas fa-external-link-alt"></i></a>':'<p class="detail-note">Purchase link will be added soon.</p>'):(book.fileUrl?'<a class="detail-primary" href="'+escapeHTML(safeExternalUrl(book.fileUrl))+'" target="_blank" rel="noopener noreferrer">Download free book</a>':'<p class="detail-note">Free download is not available yet.</p>');
  const body=document.getElementById("book-details-body");
  body.innerHTML='<div class="book-detail-layout"><img class="book-detail-cover" src="'+escapeHTML(book.cover||"")+'" alt="Book cover"><div class="book-detail-copy"><span class="book-access-badge '+(store?"store":"free")+'">'+(store?"Store book":"Free book")+'</span><h2>'+escapeHTML(book.title)+'</h2><p class="author">by '+escapeHTML(book.author)+'</p><p class="book-detail-meta">'+escapeHTML((book.genre||"").replace(/-/g," "))+' · '+escapeHTML((book.format||"").toUpperCase())+'</p><p>'+escapeHTML(book.description||"No description added yet.")+'</p><div class="detail-actions">'+action+'<button type="button" class="read-btn" id="detail-add-list">Add to reading list</button></div></div></div>';
  document.getElementById("detail-add-list").addEventListener("click",()=>addToReadingList(book.title,book.author)); openModal("book-details-modal");
}
// Reading list management
function addToReadingList(title, author) {
  const existingBook = readingList.find((book) => book.title === title);

  if (existingBook) {
    showNotification(`${title} is already in your reading list!`);
    return;
  }

  readingList.push({
    title: title,
    author: author,
    dateAdded: new Date().toLocaleDateString(),
  });
  localStorage.setItem("bookverse-reading-list", JSON.stringify(readingList));

  updateReadingListDisplay();
  showNotification(`${title} added to reading list!`);
}

function removeFromReadingList(title) {
  readingList = readingList.filter((book) => book.title !== title);
  localStorage.setItem("bookverse-reading-list", JSON.stringify(readingList));
  updateReadingListDisplay();
}

function updateReadingListDisplay() {
  const readingCount = document.getElementById("reading-count");
  const readingListItems = document.getElementById("reading-list-items");

  readingCount.textContent = readingList.length;

  if (readingList.length === 0) {
    readingListItems.innerHTML =
      "<p>Your reading list is empty. Start exploring our library!</p>";
  } else {
    readingListItems.innerHTML = "";
    readingList.forEach((book) => {
      const listItem = document.createElement("div");
      listItem.className = "reading-list-item";
      listItem.innerHTML = `
                <div>
                    <h4>${book.title}</h4>
                    <p>by ${book.author}</p>
                    <small>Added: ${book.dateAdded}</small>
                </div>
                <div>
                    <button onclick="openReader('${book.title}', '${book.author}')" style="margin-right: 10px; background: #3498db; color: white; border: none; padding: 5px 10px; border-radius: 3px;">Read</button>
                    <button onclick="removeFromReadingList('${book.title}')" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 3px;">Remove</button>
                </div>
            `;
      readingListItems.appendChild(listItem);
    });
  }
}

function clearReadingList() {
  readingList = [];
  localStorage.setItem("bookverse-reading-list", JSON.stringify(readingList));
  updateReadingListDisplay();
  showNotification("Reading list cleared!");
}

function startReading() {
  if (readingList.length === 0) {
    showNotification("Your reading list is empty!");
    return;
  }

  const firstBook = readingList[0];
  openReader(firstBook.title, firstBook.author);
  closeModal();
}

// E-book reader functionality
function openReader(title, author) {
  const readerModal = document.getElementById("reader-modal");
  const readerTitle = document.getElementById("reader-title");
  const readerContent = document.getElementById("reader-content");

  readerTitle.textContent = `${title} by ${author}`;

  const selectedBook=books.find(book=>book.title===title&&book.author===author);
  if(selectedBook&&selectedBook.fileUrl){readerContent.innerHTML=`<p>Open the linked book file: <a href="${escapeHTML(selectedBook.fileUrl)}" target="_blank" rel="noopener noreferrer">Read book</a></p>`;}
  else{readerContent.innerHTML='<p class="empty-state">No book file is linked yet. Add a PDF or EPUB URL in Admin to make this title accessible.</p>';}

  readerModal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeReader() {
  document.getElementById("reader-modal").style.display = "none";
  document.body.style.overflow = "auto";
}

function adjustFontSize(change) {
  const readerContent = document.getElementById("reader-content");
  const currentSize = parseFloat(
    window.getComputedStyle(readerContent).fontSize
  );
  const newSize = currentSize + change * 2;

  if (newSize >= 12 && newSize <= 24) {
    readerContent.style.fontSize = newSize + "px";
  }
}

function toggleTheme() {
  const readerContent = document.getElementById("reader-content");
  readerContent.classList.toggle("dark");
}

// Library filter controls
function setupLibraryFilters() {
  const genre=document.getElementById("genre-filter"), format=document.getElementById("format-filter"), author=document.getElementById("author-search"), sort=document.getElementById("sort-books"), reset=document.getElementById("reset-library-filters");
  genre.addEventListener("change",()=>{activeGenre=genre.value;applyLibraryFilters();});
  format.addEventListener("change",()=>{activeFormat=format.value;applyLibraryFilters();});
  author.addEventListener("input",()=>{activeAuthorQuery=author.value.trim().toLowerCase();applyLibraryFilters();});
  if(sort)sort.addEventListener("change",()=>{activeSort=sort.value;applyLibraryFilters();});
  if(reset)reset.addEventListener("click",()=>{activeGenre="";activeFormat="";activeAuthorQuery="";activeSearchQuery="";activeSort="featured";genre.value="";format.value="";author.value="";if(sort)sort.value="featured";document.getElementById("book-search").value="";applyLibraryFilters();});
}
// Local admin dashboard (browser-only demo; not secure for public admin access)
function persistBooks() { localStorage.setItem("bookverse-books", JSON.stringify(books)); }
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
}
function resetAdminForm() {
  const form=document.getElementById("admin-book-form"); if(form) form.reset();
  const id=document.getElementById("admin-book-id"); if(id) id.value="";
  const button=document.getElementById("admin-save-btn"); if(button) button.textContent="Add Book";
}
function renderAdminBooks() {
  const list=document.getElementById("admin-books-list"); if(!list) return;
  if(!books.length){list.innerHTML='<p class="empty-state">No books added yet.</p>';return;}
  list.innerHTML=books.map(book=>`<div class="admin-book-row"><div><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)} · ${escapeHTML(book.genre)}</small></div><div class="admin-row-actions"><button type="button" data-edit-book="${Number(book.id)}">Edit</button><button type="button" data-delete-book="${Number(book.id)}">Delete</button></div></div>`).join("");
}
function editAdminBook(id) {
  const book=books.find(item=>Number(item.id)===Number(id)); if(!book)return;
  document.getElementById("admin-book-id").value=book.id;
  document.getElementById("admin-title").value=book.title||"";
  document.getElementById("admin-author").value=book.author||"";
  document.getElementById("admin-genre").value=book.genre||"fiction";
  document.getElementById("admin-format").value=book.format||"pdf";
  document.getElementById("admin-cover").value=book.cover||"";
  document.getElementById("admin-file").value=book.fileUrl||"";
  document.getElementById("admin-access-type").value=book.accessType||"free";
  document.getElementById("admin-buy-url").value=book.buyUrl||"";
  document.getElementById("admin-description").value=book.description||"";
  document.getElementById("admin-save-btn").textContent="Save Changes";
  document.getElementById("admin-title").focus();
}
function deleteAdminBook(id) {
  const book=books.find(item=>Number(item.id)===Number(id));
  if(!book||!window.confirm(`Delete "${book.title}" from this browser's catalogue?`))return;
  books=books.filter(item=>Number(item.id)!==Number(id));persistBooks();displayBooks();renderAdminBooks();showNotification("Book deleted.");
}
function saveAdminBook(event) {
  event.preventDefault();
  const id=document.getElementById("admin-book-id").value;
  const title=document.getElementById("admin-title").value.trim();
  const author=document.getElementById("admin-author").value.trim();
  if(!title||!author)return;
  const existing=id?books.find(item=>Number(item.id)===Number(id)):null;
  const book={id:existing?existing.id:Math.max(0,...books.map(item=>Number(item.id)||0))+1,title,author,
    genre:document.getElementById("admin-genre").value,format:document.getElementById("admin-format").value,
    cover:safeExternalUrl(document.getElementById("admin-cover").value.trim())||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    fileUrl:safeExternalUrl(document.getElementById("admin-file").value.trim()),
    accessType:document.getElementById("admin-access-type").value,
    buyUrl:safeExternalUrl(document.getElementById("admin-buy-url").value.trim()),
    rating:existing?existing.rating||0:0,
    description:document.getElementById("admin-description").value.trim()};
  if(existing)books=books.map(item=>Number(item.id)===Number(id)?book:item);else books.push(book);
  persistBooks();displayBooks();renderAdminBooks();resetAdminForm();showNotification(existing?"Book updated.":"Book added.");
}

// Modal functionality
function openModal(modalId) {
  document.getElementById(modalId).style.display = "block";
}

function closeModal() {
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    modal.style.display = "none";
  });
}

// Notification system
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 3000;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 300px;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 4000);
}

// Contact form functionality
function handleContactForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const inquiryType = document.getElementById("inquiry-type").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    showNotification(
      "Thank you! Your message has been sent. We will respond within 24 hours."
    );
    document.getElementById("contact-form").reset();
  } else {
    showNotification("Please fill in all required fields.");
  }
}

// Navigation functionality
function handleNavigation() {
  const navLinks = document.querySelectorAll(
    ".nav-link:not(.reading-list-btn):not(.login-btn)"
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      scrollToSection(targetId);
    });
  });
}

// ================= MOBILE MENU =================
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Link click → menu close
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});
 




// Newsletter subscription
function handleNewsletter() {
  const newsletterBtn = document.querySelector(".newsletter button");
  const newsletterInput = document.querySelector(".newsletter input");

  newsletterBtn.addEventListener("click", () => {
    const email = newsletterInput.value;
    if (email && email.includes("@")) {
      showNotification(
        "Thank you for subscribing! You will receive updates on new releases and exclusive offers."
      );
      newsletterInput.value = "";
    } else {
      showNotification("Please enter a valid email address.");
    }
  });
}

// Search functionality for header
function setupHeaderSearch() {
  const searchInput = document.getElementById("book-search");

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchBooks();
    }
  });
}

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function () {
  // Display initial books
  displayBooks();

  // Setup library filters
  setupLibraryFilters();

  // Setup header search
  setupHeaderSearch();

  // Reading list modal functionality
  const readingListBtn = document.querySelector(".reading-list-btn");
  const readingListModal = document.getElementById("reading-list-modal");
  const clearListBtn = document.getElementById("clear-list");
  const startReadingBtn = document.getElementById("start-reading");

  readingListBtn.addEventListener("click", function (e) {
    e.preventDefault();
    openModal("reading-list-modal");
  });

  clearListBtn.addEventListener("click", clearReadingList);
  startReadingBtn.addEventListener("click", startReading);

  // Admin dashboard
  const adminForm=document.getElementById("admin-book-form");
  if(adminForm)adminForm.addEventListener("submit",saveAdminBook);
  const adminList=document.getElementById("admin-books-list");
  if(adminList)adminList.addEventListener("click",event=>{
    const editId=event.target.closest("[data-edit-book]")?.dataset.editBook;
    const deleteId=event.target.closest("[data-delete-book]")?.dataset.deleteBook;
    if(editId)editAdminBook(editId);
    if(deleteId)deleteAdminBook(deleteId);
  });
  renderAdminBooks();

  // Close modals functionality
  const closeButtons = document.querySelectorAll(".close");
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target.classList.contains("modal")) {
      closeModal();
    }
  });

  // Contact form
  const contactForm = document.getElementById("contact-form");
  contactForm.addEventListener("submit", handleContactForm);

  // Initialize navigation
  handleNavigation();
  handleNewsletter();

  // Initialize displays
  updateReadingListDisplay();
});

// Scroll effects
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
  }
});

// Keyboard shortcuts for reader
document.addEventListener("keydown", function (e) {
  const readerModal = document.getElementById("reader-modal");
  if (readerModal.style.display === "block") {
    switch (e.key) {
      case "Escape":
        closeReader();
        break;
      case "+":
      case "=":
        adjustFontSize(1);
        break;
      case "-":
        adjustFontSize(-1);
        break;
      case "t":
      case "T":
        toggleTheme();
        break;
    }
  }
});

