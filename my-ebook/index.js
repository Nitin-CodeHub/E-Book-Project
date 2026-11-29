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
  closeModal();
  openReader(firstBook.title, firstBook.author);
}

// PDF / EPUB reading experience
let activeReaderBook = null;
let activePdfDocument = null;
let activePdfPage = 1;
let activeEpubBook = null;
let activeEpubRendition = null;
let readerFontSize = 18;
let readerDarkMode = false;
let readerRenderToken = 0;

function readerStorageKey(kind, book) {
  return "bookverse-" + kind + "-" + String(book.id || book.title).replace(/[^a-z0-9_-]/gi, "_");
}
function getReaderProgress(book) {
  try { return JSON.parse(localStorage.getItem(readerStorageKey("progress", book)) || "null"); } catch (error) { return null; }
}
function saveReaderProgress(book, progress) {
  try { localStorage.setItem(readerStorageKey("progress", book), JSON.stringify(progress)); } catch (error) { showNotification("Unable to save reading progress in this browser."); }
}
function getReaderBookmarks(book) {
  try { return JSON.parse(localStorage.getItem(readerStorageKey("bookmarks", book)) || "[]"); } catch (error) { return []; }
}
function saveReaderBookmarks(book, bookmarks) {
  localStorage.setItem(readerStorageKey("bookmarks", book), JSON.stringify(bookmarks));
  renderReaderBookmarks();
}
function updateReaderProgress(percent, label) {
  const safePercent = Math.max(0, Math.min(100, Number(percent) || 0));
  document.getElementById("reader-progress-fill").style.width = safePercent + "%";
  document.getElementById("reader-progress-label").textContent = label || Math.round(safePercent) + "% read";
}
function setReaderMessage(message) {
  const el = document.getElementById("reader-message");
  el.hidden = !message;
  el.textContent = message || "";
}
function cleanupReaderDocument() {
  readerRenderToken++;
  if (activeEpubRendition) { try { activeEpubRendition.destroy(); } catch (error) {} }
  if (activeEpubBook) { try { activeEpubBook.destroy(); } catch (error) {} }
  activeEpubRendition = null; activeEpubBook = null; activePdfDocument = null;
  document.getElementById("pdf-reader").hidden = true;
  document.getElementById("epub-reader").hidden = true;
  document.getElementById("pdf-canvas").getContext("2d").clearRect(0,0,document.getElementById("pdf-canvas").width,document.getElementById("pdf-canvas").height);
}
function renderReaderBookmarks() {
  const list=document.getElementById("reader-bookmarks-list"), empty=document.getElementById("reader-bookmarks-empty");
  if(!list||!activeReaderBook)return;
  const items=getReaderBookmarks(activeReaderBook);
  empty.hidden=items.length>0;
  list.innerHTML="";
  items.forEach((item,index)=>{
    const row=document.createElement("div"); row.className="reader-bookmark-item";
    const go=document.createElement("button"); go.type="button"; go.className="reader-bookmark-go"; go.textContent=item.label||("Bookmark "+(index+1));
    go.addEventListener("click",()=>goToBookmark(item));
    const remove=document.createElement("button"); remove.type="button"; remove.className="reader-bookmark-remove"; remove.textContent="×"; remove.setAttribute("aria-label","Remove bookmark");
    remove.addEventListener("click",()=>{const next=getReaderBookmarks(activeReaderBook);next.splice(index,1);saveReaderBookmarks(activeReaderBook,next);});
    row.append(go,remove);list.appendChild(row);
  });
}
function saveCurrentBookmark() {
  if(!activeReaderBook)return;
  let location;
  if(activePdfDocument) location={type:"pdf",page:activePdfPage,label:"Page "+activePdfPage};
  else if(activeEpubRendition) {
    const current=activeEpubRendition.currentLocation();
    const cfi=current&&current.start&&current.start.cfi;
    if(!cfi){showNotification("Wait for the chapter to load before bookmarking.");return;}
    location={type:"epub",cfi,label:"EPUB location"};
  } else {showNotification("Open a book before saving a bookmark.");return;}
  const bookmarks=getReaderBookmarks(activeReaderBook);
  if(!bookmarks.some(item=>item.type===location.type&&(item.page===location.page||item.cfi===location.cfi))) {
    bookmarks.push(location);saveReaderBookmarks(activeReaderBook,bookmarks);showNotification("Bookmark saved.");
  } else showNotification("This location is already bookmarked.");
}
function goToBookmark(item) {
  if(item.type==="pdf"&&activePdfDocument) renderPdfPage(item.page);
  else if(item.type==="epub"&&activeEpubRendition) activeEpubRendition.display(item.cfi);
  else showNotification("This bookmark belongs to another book format.");
}
async function renderPdfPage(pageNumber) {
  if(!activePdfDocument)return;
  const token=readerRenderToken;
  activePdfPage=Math.max(1,Math.min(activePdfDocument.numPages,pageNumber));
  const page=await activePdfDocument.getPage(activePdfPage);
  if(token!==readerRenderToken)return;
  const canvas=document.getElementById("pdf-canvas"), context=canvas.getContext("2d");
  const base=page.getViewport({scale:1});
  const availableWidth=Math.max(280,document.getElementById("reader-content").clientWidth-64);
  const scale=Math.min(1.8,availableWidth/base.width);
  const viewport=page.getViewport({scale});
  canvas.width=viewport.width;canvas.height=viewport.height;
  await page.render({canvasContext:context,viewport}).promise;
  if(token!==readerRenderToken)return;
  document.getElementById("reader-page-label").textContent="Page "+activePdfPage+" / "+activePdfDocument.numPages;
  document.getElementById("reader-prev").disabled=activePdfPage<=1;
  document.getElementById("reader-next").disabled=activePdfPage>=activePdfDocument.numPages;
  const percent=activePdfPage/activePdfDocument.numPages*100;
  updateReaderProgress(percent,Math.round(percent)+"% · Page "+activePdfPage+" of "+activePdfDocument.numPages);
  saveReaderProgress(activeReaderBook,{type:"pdf",page:activePdfPage,percent});
  setReaderMessage("");
}
async function openPdfReader(url) {
  if(!window.pdfjsLib)throw new Error("PDF reader library could not load. Check your internet connection and refresh.");
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  document.getElementById("pdf-reader").hidden=false;
  document.getElementById("reader-status").textContent="Loading PDF…";
  const task=pdfjsLib.getDocument({url,withCredentials:false});
  activePdfDocument=await task.promise;
  document.getElementById("reader-status").textContent=activePdfDocument.numPages+" pages · PDF";
  const saved=getReaderProgress(activeReaderBook);
  await renderPdfPage(saved&&saved.type==="pdf"?saved.page:1);
}
async function openEpubReader(url) {
  if(typeof window.ePub!=="function")throw new Error("EPUB reader library could not load. Check your internet connection and refresh.");
  document.getElementById("epub-reader").hidden=false;
  document.getElementById("reader-status").textContent="Loading EPUB…";
  activeEpubBook=window.ePub(url);
  activeEpubRendition=activeEpubBook.renderTo("epub-reader",{width:"100%",height:"100%",flow:"paginated",spread:"none"});
  activeEpubRendition.themes.default({"body":{"font-size":readerFontSize+"px","line-height":"1.7","padding":"1rem"}});
  activeEpubRendition.themes.register("bookverse-dark",{"body":{"background":"#172033 !important","color":"#e8edf7 !important"}});
  activeEpubRendition.themes.register("bookverse-light",{"body":{"background":"#ffffff !important","color":"#263247 !important"}});
  activeEpubRendition.themes.select(readerDarkMode?"bookverse-dark":"bookverse-light");
  activeEpubRendition.on("relocated",location=>{
    if(!location||!location.start)return;
    const percent=location.start.percentage||0;
    document.getElementById("reader-page-label").textContent="EPUB · "+Math.round(percent*100)+"%";
    document.getElementById("reader-prev").disabled=false;document.getElementById("reader-next").disabled=false;
    updateReaderProgress(percent*100);
    saveReaderProgress(activeReaderBook,{type:"epub",cfi:location.start.cfi,percent:percent*100});
  });
  const saved=getReaderProgress(activeReaderBook);
  await activeEpubRendition.display(saved&&saved.type==="epub"?saved.cfi:undefined);
  document.getElementById("reader-status").textContent=activeReaderBook.title+" · EPUB";
  setReaderMessage("");
}
async function openReader(title, author) {
  const book=books.find(item=>item.title===title&&item.author===author);
  if(!book){showNotification("This book is not available in the catalogue.");return;}
  if(book.accessType==="store"){showNotification("This is a store title. Open its Buy link from Book Details.");return;}
  const url=safeExternalUrl(book.fileUrl||"");
  if(!url){showNotification("This book has no valid file URL yet. Add a PDF or EPUB URL in Admin.");return;}
  activeReaderBook=book;activePdfPage=1;readerFontSize=18;readerDarkMode=false;
  cleanupReaderDocument();
  document.getElementById("reader-title").textContent=title+" by "+author;
  document.getElementById("reader-content").classList.remove("dark");
  document.getElementById("reader-page-label").textContent="Loading…";
  document.getElementById("reader-status").textContent="Preparing your book…";
  document.getElementById("reader-prev").disabled=true;document.getElementById("reader-next").disabled=true;
  updateReaderProgress(0,"Loading book…");setReaderMessage("Loading your book. Large files may take a moment.");
  renderReaderBookmarks();
  const modal=document.getElementById("reader-modal");modal.style.display="block";modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
  try {
    const format=(book.format||url.split("?")[0].split(".").pop()).toLowerCase();
    if(format==="pdf")await openPdfReader(url);
    else if(format==="epub")await openEpubReader(url);
    else {setReaderMessage("This format is not supported by the in-page reader. Use the book's details page to open its file.");document.getElementById("reader-status").textContent="Unsupported in-page format";}
  } catch(error) {
    console.error("BookVerse reader error:",error);
    setReaderMessage("Unable to load this book. The file may block cross-origin access, be unavailable, or use an unsupported format. You can open the original file from Book Details.");
    document.getElementById("reader-status").textContent="Could not load book";
  }
}
function closeReader() {
  cleanupReaderDocument();
  const modal=document.getElementById("reader-modal");modal.style.display="none";modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="auto";activeReaderBook=null;
}
function adjustFontSize(change) {
  readerFontSize=Math.max(12,Math.min(30,readerFontSize+change*2));
  const content=document.getElementById("reader-content");content.style.fontSize=readerFontSize+"px";
  if(activeEpubRendition)activeEpubRendition.themes.fontSize(readerFontSize+"px");
}
function toggleTheme() {
  readerDarkMode=!readerDarkMode;
  document.getElementById("reader-content").classList.toggle("dark",readerDarkMode);
  if(activeEpubRendition)activeEpubRendition.themes.select(readerDarkMode?"bookverse-dark":"bookverse-light");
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
    if (e.target.id === "reader-modal") closeReader();
    else if (e.target.classList.contains("modal")) closeModal();
  });

  // Reader navigation and bookmarks
  document.getElementById("reader-prev").addEventListener("click", () => {
    if (activePdfDocument) renderPdfPage(activePdfPage - 1);
    else if (activeEpubRendition) activeEpubRendition.prev();
  });
  document.getElementById("reader-next").addEventListener("click", () => {
    if (activePdfDocument) renderPdfPage(activePdfPage + 1);
    else if (activeEpubRendition) activeEpubRendition.next();
  });
  document.getElementById("reader-bookmark").addEventListener("click", saveCurrentBookmark);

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
      case "ArrowLeft":
        if (activePdfDocument) renderPdfPage(activePdfPage - 1);
        else if (activeEpubRendition) activeEpubRendition.prev();
        break;
      case "ArrowRight":
        if (activePdfDocument) renderPdfPage(activePdfPage + 1);
        else if (activeEpubRendition) activeEpubRendition.next();
        break;
    }
  }
});

