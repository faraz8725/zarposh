// Background images array - add your image paths here
const backgroundImages = [
  'photo.webp',
  'image1.webp',
  'image4.jpeg',
  'image3.jpeg'
];

let currentImageIndex = 0;

// Change background image every 2 seconds
function changeBackgroundImage() {
  const homeSection = document.querySelector('.home');
  homeSection.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
  currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
}

// Start background rotation when page loads
window.addEventListener('load', () => {
  changeBackgroundImage();
  setInterval(changeBackgroundImage, 2000);
});

// Search functionality
const searchableContent = {
  'home': {
    title: 'Home',
    content: 'Zarposh By Rida Find the best products at amazing prices Shop Now',
    section: 'home'
  },
  'shop': {
    title: 'Shop Now',
    content: 'Our Products Black Kurti Yellow Kurti Red kurti Pink Kurti White kurti Brown kurti',
    section: 'shop'
  },
  'black-kurti': {
    title: 'Black Kurti',
    content: 'Black Kurti Price 200rs',
    section: 'shop'
  },
  'yellow-kurti': {
    title: 'Yellow Kurti',
    content: 'Yellow Kurti Price 400rs',
    section: 'shop'
  },
  'red-kurti': {
    title: 'Red Kurti',
    content: 'Red kurti price 350rs',
    section: 'shop'
  },
  'pink-kurti': {
    title: 'Pink Kurti',
    content: 'Pink Kurti price 400rs',
    section: 'shop'
  },
  'white-kurti': {
    title: 'White Kurti',
    content: 'White kurti price 200rs',
    section: 'shop'
  },
  'brown-kurti': {
    title: 'Brown Kurti',
    content: 'Brown kurti price 300rs',
    section: 'shop'
  },
  'about': {
    title: 'About Us',
    content: 'About Us Welcome to Zarposh chicken suits fun quirky comfortable',
    section: 'about'
  },
  'contact': {
    title: 'Contact Us',
    content: 'Contact Us WhatsApp 7398434859 Instagram Location',
    section: 'contact'
  }
};

function performSearch(query) {
  if (!query.trim()) return [];
  
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  Object.values(searchableContent).forEach(item => {
    if (item.title.toLowerCase().includes(lowerQuery) || 
        item.content.toLowerCase().includes(lowerQuery)) {
      results.push(item);
    }
  });
  
  return results;
}

function displaySearchResults(results) {
  const resultsContainer = document.getElementById('searchResults');
  
  if (results.length === 0) {
    resultsContainer.innerHTML = '<div class="search-result-item">No results found</div>';
  } else {
    resultsContainer.innerHTML = results.map(result => 
      `<div class="search-result-item" onclick="scrollToSection('${result.section}'); hideSearchResults()">
        <strong>${result.title}</strong>
      </div>`
    ).join('');
  }
  
  resultsContainer.style.display = 'block';
}

function hideSearchResults() {
  document.getElementById('searchResults').style.display = 'none';
}

// Search event listeners
document.getElementById('searchInput').addEventListener('input', (e) => {
  const query = e.target.value;
  if (query.trim()) {
    const results = performSearch(query);
    displaySearchResults(results);
  } else {
    hideSearchResults();
  }
});

document.getElementById('searchBtn').addEventListener('click', () => {
  const query = document.getElementById('searchInput').value;
  if (query.trim()) {
    const results = performSearch(query);
    displaySearchResults(results);
  }
});

// Hide search results when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container') && !e.target.closest('.search-results')) {
    hideSearchResults();
  }
});

// Scroll to section from button click
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Simple contact form submission (for now just alert)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for contacting us! We'll reply soon.");
  e.target.reset();
});
document.getElementById('div1').style.backgroundImage = "url('chicken1.webp')";
document.getElementById('div2').style.backgroundImage = "url('chicken2.webp')";
document.getElementById('div3').style.backgroundImage = "url('chicken3.webp')";
document.getElementById('div4').style.backgroundImage = "url('chicken1.jpeg')";
document.getElementById('div5').style.backgroundImage = "url('chicken2.jpg')";
document.getElementById('div6').style.backgroundImage = "url('chicken7.jpeg')";
// Select all buttons with class "btn"

