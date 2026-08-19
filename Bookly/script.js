// =====================================================
// 1) ZGJEDHJA E ELEMENTEVE HTML
// =====================================================
// Këtu marrim referencat në elementet e faqes (input, button, modal, etj.)
// që do t'i përdorim më vonë në JavaScript.
const searchInput = document.querySelector("#searchInput"); // Merr kutinë e tekstit ku shkruhet kërkimi i librit.
const searchBtn = document.querySelector("#searchBtn"); // Merr butonin që nis kërkimin kur klikohet.
const suggestionsBox = document.querySelector("#suggestionsBox"); // Merr kutinë e sugjerimeve që shfaqet ndërsa përdoruesi shkruan.
const suggestionsList = document.querySelector("#suggestionsList"); // Merr listën e sugjerimeve (UL).
const stateMessage = document.querySelector("#stateMessage"); // Merr mesazhin e statusit si "Loading..." ose "No books found".
const resultsGrid = document.querySelector("#resultsGrid"); // Merr zonën ku do të shfaqen kartat e librave.
const paginationArea = document.querySelector("#paginationArea"); // Merr seksionin e paginimit për faqe të mëparshme dhe të ardhshme.
const prevBtn = document.querySelector("#prevBtn"); // Merr butonin "Previous" për të kaluar në faqen më të vogël.
const nextBtn = document.querySelector("#nextBtn"); // Merr butonin "Next" për të kaluar në faqen pasuese.
const pageIndicator = document.querySelector("#pageIndicator"); // Merr tekstin që tregon numrin e faqes aktuale.
const randomBtn = document.querySelector("#randomBtn"); // Merr butonin që hap një libër të rastësishëm.
const modalOverlay = document.querySelector("#modalOverlay"); // Merr shtresën e mbuluar të modalit.
const modalContent = document.querySelector("#modalContent"); // Merr pjesën e brendshme të modalit ku shfaqen detajet e librit.
const closeModalBtn = document.querySelector("#closeModalBtn"); // Merr butonin për mbylljen e modalit.
const brandHomeBtn = document.querySelector("#brandHomeBtn"); // Merr logon/brand-in e faqes që kthen përdoruesin në home/random state.

// =====================================================
// 2) KONFIGURIMI I API-DHE TË DHËNAVE TË FAQES
// =====================================================
// API_URL është adresa ku dërgojmë kërkimin e librave. // Vendos URL-në bazë të OpenLibrary API-së.
// RESULTS_PER_PAGE tregon sa libra do të shfaqen në secilën faqe. // Përcakton numrin e rezultateve për faqe.
const API_URL = "https://openlibrary.org/search.json?q="; // Krijon bashkimin e bazës së API-së me tekstin e kërkimit.
const RESULTS_PER_PAGE = 10; // Vendos që në çdo faqe të shfaqen 10 libra.
// Lista e termave të kërkimit për startup-in random. // Përmban fjalë kyçe të ndryshme për të ngarkuar libra të rastësishëm kur hapet aplikacioni.
const DEFAULT_SEARCH_QUERIES = [
  "fiction", // Termi i parë i kërkimit për bibliotekën e ngjashme me romane.
  "science", // Termi i dytë, për libra shkencorë.
  "history", // Termi i tretë, për libra historikë.
  "mystery", // Termi i katërt, për libra misteri.
  "poetry", // Termi i pestë, për poezi.
  "adventure", // Termi i gjashtë, për aventurë.
  "fantasy", // Termi i shtatë, për fantazi.
  "classics" // Termi i tetë, për libra klasikë.
];

// Lista e librave të parazgjedhur që shfaqen kur faqja hapet ose kur API nuk funksionon. // Kjo siguron që faqja të mos mbetet bosh nëse ka problem me rrjetin ose API-n.
const DEFAULT_BOOKS = [
  { title: "The Hobbit", author_name: ["J.R.R. Tolkien"], first_publish_year: 1937, edition_count: 154, cover_i: 7228160, subject: ["Fantasy", "Adventure", "Middle-earth"] }, // Libri i parë i backup-it me autorin, vitin dhe kopertinën.
  { title: "Pride and Prejudice", author_name: ["Jane Austen"], first_publish_year: 1813, edition_count: 120, cover_i: 12581799, subject: ["Classic", "Romance", "Society"] }, // Libri i dytë klasik me temën e dashurisë dhe shoqërisë.
  { title: "Atomic Habits", author_name: ["James Clear"], first_publish_year: 2018, edition_count: 80, cover_i: 12820475, subject: ["Self-help", "Psychology", "Productivity"] }, // Libri i tretë për zhvillim personal dhe zakone.
  { title: "The Alchemist", author_name: ["Paulo Coelho"], first_publish_year: 1988, edition_count: 94, cover_i: 12915199, subject: ["Fiction", "Adventure", "Philosophy"] }, // Libri i katërt për aventurë dhe filozofi.
  { title: "The Great Gatsby", author_name: ["F. Scott Fitzgerald"], first_publish_year: 1925, edition_count: 88, cover_i: 12649244, subject: ["Classic", "American literature", "Drama"] }, // Libri i pestë klasik amerikan.
  { title: "Sapiens", author_name: ["Yuval Noah Harari"], first_publish_year: 2014, edition_count: 60, cover_i: 12605059, subject: ["History", "Anthropology", "Science"] }, // Libri i gjashtë për histori dhe njerëzimin.
  { title: "Dune", author_name: ["Frank Herbert"], first_publish_year: 1965, edition_count: 200, cover_i: 12647900, subject: ["Science fiction", "Epic", "Adventure"] }, // Libri i shtatë shkencor-fantastik me epik stil.
  { title: "To Kill a Mockingbird", author_name: ["Harper Lee"], first_publish_year: 1960, edition_count: 96, cover_i: 12622577, subject: ["Classic", "Drama", "Justice"] }, // Libri i tetë klasik me temë të drejtësisë.
  { title: "The Catcher in the Rye", author_name: ["J.D. Salinger"], first_publish_year: 1951, edition_count: 70, cover_i: 12605290, subject: ["Classic", "Coming-of-age", "Fiction"] }, // Libri i nëntë për rritje dhe identitet.
  { title: "The Silent Patient", author_name: ["Alex Michaelides"], first_publish_year: 2019, edition_count: 52, cover_i: 12345678, subject: ["Thriller", "Mystery", "Psychology"] }, // Libri i dhjetë thriller me mister.
  { title: "Educated", author_name: ["Tara Westover"], first_publish_year: 2018, edition_count: 48, cover_i: 12786788, subject: ["Memoir", "Education", "Inspiration"] }, // Libri i njëmbëdhjetë memoir dhe inspirim.
  { title: "The Book Thief", author_name: ["Markus Zusak"], first_publish_year: 2005, edition_count: 64, cover_i: 12678813, subject: ["Historical fiction", "War", "Friendship"] }, // Libri i dymbëdhjetë me histori dhe miqësi.
  { title: "1984", author_name: ["George Orwell"], first_publish_year: 1949, edition_count: 180, cover_i: 12645777, subject: ["Dystopian", "Classic", "Politics"] }, // Libri i trembëdhjetë klasik distopik.
  { title: "The Martian", author_name: ["Andy Weir"], first_publish_year: 2011, edition_count: 72, cover_i: 12680786, subject: ["Science fiction", "Survival", "Humor"] }, // Libri i katërmbëdhjetë për mbijetesë në hapësirë.
  { title: "Becoming", author_name: ["Michelle Obama"], first_publish_year: 2018, edition_count: 44, cover_i: 12821921, subject: ["Memoir", "Inspiration", "Politics"] } // Libri i pesëmbëdhjetë memoir për jetë dhe inspirim.
];

// Këto variabla ruajnë gjendjen aktuale të aplikacionit. // Këto variabla ndihmojnë në ruajtjen e të dhënave të përdorura në ekran.
// currentBooks = librat e shfaqur në momentin e tanishëm. // Array që mban objektet e librave të momentit.
// currentPage = faqja aktuale e paginimit. // Tregon se cilën faqe të rezultateve po shikon përdoruesi.
// totalFound = numri total i librave që u gjetën. // Përdoret për të llogaritur sa faqe ka.
let currentBooks = []; // Inicialisht nuk ka libra të shfaqur.
let currentPage = 1; // Fillon në faqen e parë.
let totalFound = 0; // Fillimisht nuk ka rezultate të gjetura.

// Funksioni për të ndryshuar mesazhin e statusit në ekran. // Kjo funksion thjesht vendos një tekst të caktuar në mesazhin e statusit.
function setState(message) {
  stateMessage.textContent = message; // Vendos tekstin e mesazhit në elementin e statusit.
  stateMessage.classList.remove("hidden"); // Tregon mesazhin duke hequr klasën hidden.
}

// =====================================================
// 3) KËRKOJA DHE FETCH-I NGA API
// =====================================================
// Kjo funksion bën kërkimin në OpenLibrary dhe merr rezultatet. // Këtu dërgohet kërkimi tek API dhe pasoi përpunohen përgjigjet.
async function searchBooks(page, isStartupLoad = false) {
  const query = searchInput.value.trim(); // Merr tekstin e kërkimit dhe e pastron nga hapësirat e tepërta.
  if (query === "" && !isStartupLoad) { // Nëse përdoruesi nuk ka shkruar asgjë dhe nuk është ngarkim fillestar, ndalon kërkimin.
    setState("Please enter a search term."); // Shfaq mesazhin që kërkimi duhet të jetë i plotë.
    return; // Nxjerr nga funksioni.
  }

  currentPage = page; // Vendos faqen aktuale sipas parametrave.
  resultsGrid.textContent = ""; // Pastron zonën e rezultateve para se të ngarkohen të reja.
  paginationArea.classList.add("hidden"); // Fsheh zonën e paginimit ndërsa po ngarkohet.
  randomBtn.classList.add("hidden"); // Fsheh butonin random gjatë ngarkimit.
  setState("Loading..."); // Shfaq mesazhin e ngarkimit.

  try {
    // Krijohet URL-ja e kërkimit me tekstin e futur dhe faqen aktuale. // Këtu bashkohen fjalët e kërkimit, faqja dhe limiti.
    const url = API_URL + encodeURIComponent(query) + "&page=" + page + "&limit=" + RESULTS_PER_PAGE; // Krijon URL-në e saktë për API-n e OpenLibrary.
    const response = await fetch(url); // Dërgon kërkesën në rrjet dhe pret përgjigjen.

    // Nese serveri nuk kthen sukses, hidhet gabimi. // Nëse kodi HTTP nuk është 200 OK, dërgohet gabim.
    if (!response.ok) { // Kontrollon nëse përgjigja ka statusin e suksesshëm.
      throw new Error("Request failed"); // Hedh një gabim manual për të hyrë në catch.
    }

    // Shndërron përgjigjen në objekt JavaScript. // JSON është një format i lexueshëm për JavaScript.
    const data = await response.json(); // Lexon të dhënat JSON dhe i konverton në objekt JavaScript.
    const docs = data.docs || []; // Merr array-n e librave. Nëse mungon, përdor [] bosh.
    totalFound = data.numFound || 0; // Merr numrin total të rezultateve që ktheu API.

    // Nëse nuk ka asnjë rezultat, shfaq mesazhin përkatës. // Kjo ndodhi kur kërkimi nuk ka kthyer libra.
    if (docs.length === 0) { // Kontrollon nëse array e dokumenteve është bosh.
      currentBooks = []; // Pastron librat e mëparshëm.
      setState("No books found."); // Shfaq mesazhin se nuk u gjet asnjë libër.
      return; // Ndalo funksionin.
    }

    // Ruaj librat e gjetur dhe shfaq listën e tyre. // Nëse ka rezultate, ruhen në variabël dhe renderohen në ekran.
    currentBooks = docs; // Ruan rezultatet e marrura.
    stateMessage.classList.add("hidden"); // Fsheh mesazhin e statusit pasi rezultatet u ngarkuan.
    renderBooks(docs); // Kthen rezultatet në kartat HTML.
    renderPagination(); // Përditëson butonat e paginimit.
    randomBtn.classList.remove("hidden"); // Rishfaq butonin random pasi ka rezultate.
  } catch (error) {
    // Nëse fetch dështon (rrjet, server, etj.), s'lëmë appin të "plasë". // Kjo është backup në rast të gabimi të API-së.
    // Në vend të kësaj, shfaqim librat default si backup. // Përdorimi i librave default siguron që aplikacioni të vazhdojë të funksionojë.
    currentBooks = DEFAULT_BOOKS; // Vendos librat e backup-it si rezultat aktiv.
    stateMessage.classList.add("hidden"); // Fsheh mesazhin e ngarkimit.
    renderBooks(DEFAULT_BOOKS); // Shfaq librat e backup-it.
    renderPagination(); // Rishfaq paginimin edhe për backup.
    randomBtn.classList.remove("hidden"); // Rishfaq butonin random.
  }
}

// =====================================================
// 4) RENDER-IMI I KARTAVE TË LIBRAVE
// =====================================================
// Këtu krijohen elementet HTML për secilin libër dhe i shtohen në grid. // Është përgjegjëse për krijimin e kartave të vizualizuara në ekran.
function renderBooks(docs) {
  resultsGrid.textContent = ""; // Pastron grid-in para se të shtohen kartat e reja.
  for (let i = 0; i < docs.length; i++) { // Iteron përmes secilit libër në array.
    resultsGrid.appendChild(createBookCard(docs[i])); // Shton çdo kartë në grid-in e rezultateve.
  }
}

function createBookCard(book) {
  const card = document.createElement("div"); // Krijon një div të ri për kartën e librit.
  card.className = "book-card"; // I jep klasën CSS që e stilizon kartën.

  // Fallback për çdo field që mund të mungojë nga API. // Nëse një vlerë mungon, kushtet e kodit përdoren për të mos dështuar aplikacioni.
  // Kjo siguron që aplikacioni të mos "shembet" edhe nëse disa vlera mungojnë. // Në praktikë, kjo bën që kodi të jetë më i qëndrueshëm.
  const author = book.author_name ? book.author_name[0] : "Unknown author"; // Merr emrin e autorit, ose vendos tekst default nëse mungon.
  const year = book.first_publish_year ? book.first_publish_year : "Unknown year"; // Merr vitin e botimit ose tekst default.
  const editions = book.edition_count ? book.edition_count : "Unknown"; // Merr numrin e botimeve ose tekst default.

  let coverHTML; // Deklaron variablin që do të përmbajë HTML-në e kopertinës.
  if (book.cover_i) { // Kontrollon nëse libri ka një ID kopertine.
    coverHTML = `<img class="book-cover" src="https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg" alt="${book.title}">`; // Krijon HTML për imazhin e kopertinës në format të vogël.
  } else { // Nëse nuk ka kopertinë, krijohet tekst alternativ.
    coverHTML = `<div class="no-cover">No cover available</div>`; // Vendos një kuti me tekst se nuk ka kopertinë.
  }

  // Krijohet HTML-ja për kartën e librit. // Ky string përmban tekstin dhe imazhin e kartës.
  card.innerHTML = `
    ${coverHTML}
    <h3 class="book-title">${book.title}</h3>
    <p class="book-author">${author}</p>
    <p class="book-meta">📅 ${year} · 📚 ${editions} editions</p>
    <button class="details-btn">View Details</button>
  `;

  // Kur klikohet butoni, hapet modal me detajet e librit. // Shton event handler që thërret funksionin openModal.
  card.querySelector(".details-btn").addEventListener("click", function () {
    openModal(book); // Hap modalin me të dhënat e librit klikues.
  });

  return card; // Kthen kartën e përfunduar për t'u shtuar në ekran.
}

// =====================================================
// 5) MODALI ME DETALJE TË LIBRIT
// =====================================================
// Ky funksion krijon përmbajtjen e modalit dhe e bën atë të dukshëm. // Modal është dritarja e detajeve që hapet mbi faqen.
function openModal(book) {
  const author = book.author_name ? book.author_name.join(", ") : "Unknown author"; // Merr të gjithë autorët e librit, nëse ka më shumë se një.
  const year = book.first_publish_year ? book.first_publish_year : "Unknown year"; // Merr vitin e botimit ose fallback.
  const editions = book.edition_count ? book.edition_count : "Unknown"; // Merr numrin e botimeve dhe përdor default-in nëse mungon.

  let coverHTML; // Klaudon stringun për kopertinën e modalit.
  if (book.cover_i) { // Kontrollon nëse ka ID kopertine të disponueshme.
    coverHTML = `<img class="modal-cover" src="https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg" alt="${book.title}">`; // Krijon kopertinë më të madhe për modalin.
  } else { // Nëse nuk ka imazh, shfaq një tekst alternativ.
    coverHTML = `<div class="no-cover modal-no-cover">No cover available</div>`; // Vendos një kuti me tekst kur mungon imazhi.
  }

  let subjectsHTML = ""; // Vendos një varg bosh për temat e librit.
  if (book.subject && book.subject.length > 0) { // Kontrollon nëse ka tema të përcaktuara për librin.
    subjectsHTML = `<p class="modal-subjects">🏷️ ${book.subject.slice(0, 6).join(", ")}</p>`; // Shfaq deri 6 tema kryesore të librit.
  }

  let linkHTML = ""; // Krijon një lidhje bosh për të shkuar te OpenLibrary.
  if (book.key) { // Kontrollon nëse libri ka një key unike në OpenLibrary.
    linkHTML = `<a class="modal-link" href="https://openlibrary.org${book.key}" target="_blank">View on Open Library →</a>`; // Krijon lidhje për të hapur librin në OpenLibrary.
  }

  modalContent.innerHTML = `
    ${coverHTML}
    <h2 class="modal-title">${book.title}</h2>
    <p class="modal-author">${author}</p>
    <p class="modal-meta">📅 ${year} · 📚 ${editions} editions</p>
    ${subjectsHTML}
    ${linkHTML}
  `;

  // E bën modalin të dukshëm në ekran. // Heq klasën hidden për të bërë modalin të dukshëm.
  modalOverlay.classList.remove("hidden"); // Fshin "hidden" nga modalOverlay, duke e bërë modalin të dukshëm.
}

// Fsheh modalin. // Ky funksion përdoret kur duhet të mbyllet dritarja e detajit.
function closeModal() {
  modalOverlay.classList.add("hidden"); // Shton klasën hidden, që e bën modalin të padukshëm.
}

// =====================================================
// 6) PAGINIMI
// =====================================================
// Paginimi kontrollon faqet e rezultateve dhe e përditëson UI-në. // Ky seksion menaxhon navigimin midis faqeve të rezultateve.
function renderPagination() {
  const maxPage = Math.ceil(totalFound / RESULTS_PER_PAGE); // Llogarit numrin total të faqeve sipas rezultateve totale.
  pageIndicator.textContent = "Page " + currentPage; // Shfaq numrin e faqes aktuale në ekran.
  prevBtn.disabled = currentPage <= 1; // Nëse jemi në faqen e parë, butoni Previous çaktivizohet.
  nextBtn.disabled = currentPage >= maxPage; // Nëse jemi në faqen e fundit, butoni Next çaktivizohet.
  paginationArea.classList.remove("hidden"); // Tregon zonën e paginimit nëse ka rezultate.
}

// =====================================================
// 7) RANDOM PICK
// =====================================================
// Zgjedh një libër të rastësishëm nga librat e momentit dhe e hap modalin. // Ky funksion krijon një zgjedhje të rastësishme për përdoruesin.
function randomPick() {
  if (currentBooks.length === 0) return; // Nëse nuk ka libra, nuk bën asgjë.
  const randomIndex = Math.floor(Math.random() * currentBooks.length); // Zgjedh një indeks random midis 0 dhe numrit të librave.
  openModal(currentBooks[randomIndex]); // Hap modalin me libri të zgjedhur rastësisht.
}

// =====================================================
// 8) NGARKIMI I FILLIMIT
// =====================================================
// Kur hapet faqja, shfaqen disa libra të rastësishëm si "home page". // Kjo ofron një pamje fillestare të bukur dhe funksionale pa kërkim.
function loadRandomBooksOnStartup() {
  const shuffledBooks = [...DEFAULT_BOOKS] // Kopjon listën e librave default për t'u përzier.
    .sort(() => Math.random() - 0.5) // Nxjerr librat në një rend të rastësishëm.
    .slice(0, 15); // Merr vetëm 15 libra për të mbajtur faqen të pasur, por jo të mbingarkuar.

  currentBooks = shuffledBooks; // Ruan librat e përzier si rezultat aktiv.
  totalFound = shuffledBooks.length; // Vendos totalin e rezultateve të shfaqura në 15.
  stateMessage.classList.add("hidden"); // Fsheh mesazhin e statusit.
  resultsGrid.textContent = ""; // Pastron grid-in para se të shfaqen librat e rinj.
  renderBooks(shuffledBooks); // Shfaq librat e përzier në ekran.
  paginationArea.classList.add("hidden"); // Fsheh paginimin për home state.
  randomBtn.classList.remove("hidden"); // Shfaq butonin random në home page.
  searchInput.value = ""; // Pastron tekstin e kërkimit kur kthehet në home.
  closeModal(); // Mbyll modalin nëse është hapur.
}

// =====================================================
// SUGJERIME KËRKIMI (AUTOCOMPLETE)
// =====================================================
// Ky seksion ofron sugjerime ndërsa përdoruesi shkruan në search input.
// Sugjerimet kërkohen në TITULL, AUTOR dhe VITIN e botimit — jo vetëm
// në fillim të tekstit, por kudo brenda tij (mes, fund, etj).
// SISTEM I PIKËZIMIT: Librat më relevant (më të ngjashëm me kërkimin) shfaqen të parët.

const SUGGESTION_DEBOUNCE_MS = 200; // Sa pret aplikacioni pas shkrimit para se të kërkojë (shmang request për çdo shkronjë).
const SUGGESTION_FETCH_LIMIT = 20; // Sa libra merren nga API si "kandidatë" për t'u vlerësuar lokalisht.
const SUGGESTION_SHOW_LIMIT = 6; // Sa sugjerime maksimumi shfaqen në dropdown.

let suggestionDebounceTimer = null; // Mban referencën e timer-it aktual të debounce-it.
let suggestionRequestId = 0; // Numëron kërkesat, që përgjigjet e vjetruara (nga një query i mëparshëm) të injorohen.

// Pastron tekstin: heq hapësira të tepërta, bën trim dhe lowercase,
// që "  Harry   Potter  " të bëhet "harry potter".
function normalizeText(value) {
  return (value || "").toString().trim().toLowerCase().replace(/\s+/g, " ");
}

// Llogarit "relevance score" për një libër, bazuar te fjalët (token) e query-t.
// E ndajmë query-n në fjalë që "harry potter" të përputhet edhe nëse fjalët
// gjenden në pjesë të ndryshme të titullit/autorit, jo vetëm si frazë e plotë.
function getBookScore(book, query) {
  const tokens = normalizeText(query).split(" ").filter(Boolean);
  if (!tokens.length) return 0;

  const title = normalizeText(book.title);
  const author = normalizeText(book.author_name ? book.author_name.join(" ") : "");
  const year = book.first_publish_year ? String(book.first_publish_year) : "";

  if (!title && !author && !year) return 0; // Nuk ka të dhëna mbi të cilat të kontrollojmë.

  let score = 0;
  let titleHits = 0;
  let authorHits = 0;
  let yearHits = 0;

  // Kontrollo çdo fjalë të query-t veç e veç, kudo brenda tekstit (jo vetëm në fillim).
  tokens.forEach(function (word) {
    if (title.includes(word)) { titleHits++; score += 25; }
    if (author.includes(word)) { authorHits++; score += 12; }
    if (year && year.includes(word)) { yearHits++; score += 8; }
  });

  // Asnjë fjalë e query-t s'u gjet askund → libri s'ka lidhje reale me kërkimin.
  if (titleHits === 0 && authorHits === 0 && yearHits === 0) return 0;

  const fullQuery = tokens.join(" ");
  if (title.includes(fullQuery)) score += 80; // Fraza e plotë e query-t gjendet brenda titullit.
  if (tokens.length > 1 && titleHits === tokens.length) score += 40; // Të gjitha fjalët e query-t janë në titull.
  if (title === fullQuery) score += 30; // Përputhje ekzakte titull ↔ query.
  else if (title.startsWith(fullQuery)) score += 15; // Bonus i vogël, jo kusht ekskluziv për të kualifikuar rezultatin.

  return score;
}

// Heq librat e përsëritur (p.sh. botime të ndryshme të të njëjtit titull/autor),
// duke mbajtur rezultatin me score-in më të lartë (lista hyn tashmë e sortuar).
function dedupeScoredBooks(items) {
  const seen = new Set();
  const result = [];
  items.forEach(function (item) {
    const key = normalizeText(item.book.title) + "|" + normalizeText(item.book.author_name ? item.book.author_name[0] : "");
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  });
  return result;
}

// Merr librat "kandidatë" nga Open Library për query-n aktual.
// Nëse API dështon (rrjet, server, etj.), përdorim listën DEFAULT_BOOKS si fallback,
// por gjithsesi ata kalojnë nga i njëjti scoring — pra vetëm rezultatet relevante shfaqen.
async function fetchSuggestionCandidates(query) {
  try {
    const url = API_URL + encodeURIComponent(query) + "&limit=" + SUGGESTION_FETCH_LIMIT;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Suggestion request failed");
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    return DEFAULT_BOOKS; // Fallback lokal — vetëm libra relevantë do të kalojnë filtrin e score-it.
  }
}

// Funksioni kryesor: planifikon (debounce) kërkimin e sugjerimeve ndërsa përdoruesi shkruan.
function showSuggestions() {
  const query = searchInput.value.trim();

  clearTimeout(suggestionDebounceTimer); // Anulo kërkimin e planifikuar më parë.

  // Input bosh → mos shfaq sugjerime të vjetra.
  if (query === "") {
    hideSuggestions();
    return;
  }

  // Presim pak (debounce) para se të dërgojmë kërkesën, që të mos bëjmë
  // një request në API për çdo shkronjë të shkruar.
  suggestionDebounceTimer = setTimeout(function () {
    renderSuggestionsForQuery(query);
  }, SUGGESTION_DEBOUNCE_MS);
}

// Kërkon kandidatët, i vlerëson me getBookScore, i sorton dhe i shfaq.
async function renderSuggestionsForQuery(query) {
  const requestId = ++suggestionRequestId; // Identifikon këtë kërkesë specifike.
  const candidates = await fetchSuggestionCandidates(query);

  // Nëse ndërkohë përdoruesi ka shkruar diçka tjetër (ose ka mbyllur dropdown-in),
  // kjo përgjigje është e vjetruar dhe duhet injoruar.
  if (requestId !== suggestionRequestId) return;
  if (searchInput.value.trim() === "") { hideSuggestions(); return; }

  // Sortimi: score më i lartë së pari; hiqen librat me score 0 (jo relevantë);
  // tie-breaker i qëndrueshëm — renditje alfabetike sipas titullit.
  const scoredBooks = candidates
    .map(function (book) { return { book: book, score: getBookScore(book, query) }; })
    .filter(function (item) { return item.score > 0; })
    .sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return (a.book.title || "").localeCompare(b.book.title || "");
    });

  const topBooks = dedupeScoredBooks(scoredBooks)
    .slice(0, SUGGESTION_SHOW_LIMIT)
    .map(function (item) { return item.book; });

  renderSuggestionList(topBooks);
}

// Vizaton listën e sugjerimeve në DOM. Nëse s'ka rezultate relevante,
// tregon një mesazh në vend që të shfaqë libra të palidhur.
function renderSuggestionList(books) {
  suggestionsList.textContent = "";

  if (books.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "suggestion-item suggestion-empty";
    emptyItem.textContent = "No relevant books found";
    suggestionsList.appendChild(emptyItem);
    suggestionsBox.classList.remove("hidden");
    return;
  }

  books.forEach(function (book) {
    const li = document.createElement("li");
    li.className = "suggestion-item";

    const author = book.author_name && book.author_name[0] ? book.author_name[0] : "Unknown author";
    const year = book.first_publish_year ? " • " + book.first_publish_year : "";

    li.textContent = (book.title || "Untitled") + " — " + author + year;

    li.addEventListener("click", function () {
      searchInput.value = book.title || "";
      hideSuggestions();
      searchBooks(1);
    });

    suggestionsList.appendChild(li);
  });

  suggestionsBox.classList.remove("hidden");
}

// Funksioni për të fshehur sugjerimë
function hideSuggestions() {
  clearTimeout(suggestionDebounceTimer); // Anulo çdo kërkim të planifikuar por të pakryer.
  suggestionRequestId++; // "Vjetërson" çdo përgjigje API në pritje, që të mos rihapë dropdown-in.
  suggestionsBox.classList.add("hidden"); // Fsheh kutinë e sugjerimeve.
  suggestionsList.textContent = ""; // Pastron listën.
}

// =====================================================
// 9) EVENT LISTENERS
// =====================================================
// Këtu vendosen eventet: klikime, tastierë, modal, etj. // Këto rreshta e lidhin UI-në me funksionet e JavaScript.
searchBtn.addEventListener("click", function () { searchBooks(1); }); // Kur klikohet butoni i kërkimit, ekzekutohet kërkimi i faqes së parë.

// Event listener për "input" event — çdo herë kur përdoruesi shkruan, tregon sugjerimë.
// "input" ndodh me çdo shkrim/fshirje, jo vetëm kur shtypet tasta.
searchInput.addEventListener("input", showSuggestions);

// Fsheh sugjerimë kur përdoruesi klikon jashtë kutisë.
document.addEventListener("click", function (event) {
  // Nëse kliki nuk është në search input apo suggestions box, fshih sugjerimë.
  if (!searchInput.contains(event.target) && !suggestionsBox.contains(event.target)) {
    hideSuggestions();
  }
});

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") searchBooks(1); // Nëse shtypet Enter, nis kërkimin menjëherë.
});

prevBtn.addEventListener("click", function () {
  if (currentPage > 1) searchBooks(currentPage - 1); // Kur klikohet Previous, kalon në faqen më të hershme.
});

nextBtn.addEventListener("click", function () {
  searchBooks(currentPage + 1); // Kur klikohet Next, kalon në faqen e ardhshme.
});

randomBtn.addEventListener("click", randomPick); // Kur klikohet butoni random, hapet një libër rastësisht.
closeModalBtn.addEventListener("click", closeModal); // Kur klikohet x, modal mbyllet.
brandHomeBtn.addEventListener("click", loadRandomBooksOnStartup); // Kur klikohet brand-i, kthehet në home page me libra të rastësishëm.

modalOverlay.addEventListener("click", function (event) {
  if (event.target === modalOverlay) closeModal(); // Nëse klikohet jashtë modalit, modal mbyllet.
});

loadRandomBooksOnStartup(); // Thërret funksionin e ngarkimit fillestar sapo faqja hapet.
