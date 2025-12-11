// Simple interactivity for the tech news site

console.log("Tech News Global - Website Loaded!");

// Function for the CTA button
function showLatestNews() {
    alert("📰 Loading latest tech news...\n\nFeatured:\n1. AI Revolution 2024\n2. Quantum Computing Breakthrough\n3. Mars Mission Update");
    
    // Scroll to news section
    document.getElementById('news').scrollIntoView({
        behavior: 'smooth'
    });
}

// Dark mode toggle (optional feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    // You can add more dark mode styles in CSS
}

// Current date in footer
function updateFooterDate() {
    const date = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);
    
    // Find or create date element
    let dateElement = document.getElementById('current-date');
    if (!dateElement) {
        dateElement = document.createElement('p');
        dateElement.id = 'current-date';
        document.querySelector('.footer-bottom').appendChild(dateElement);
    }
    dateElement.textContent = `Current date: ${formattedDate}`;
}

// Simulate "reading time" for articles
function calculateReadingTime() {
    const articles = document.querySelectorAll('.news-content p');
    articles.forEach(article => {
        const words = article.textContent.split(' ').length;
        const readingTime = Math.ceil(words / 200); // 200 words per minute
        const timeElement = document.createElement('small');
        timeElement.innerHTML = `<i class="far fa-clock"></i> ${readingTime} min read`;
        timeElement.style.display = 'block';
        timeElement.style.marginTop = '5px';
        timeElement.style.color = '#888';
        article.parentNode.appendChild(timeElement);
    });
}

// Initialize when page loads
window.onload = function() {
    console.log("Initializing Tech News site...");
    
    // Update footer with current date
    updateFooterDate();
    
    // Calculate reading times
    calculateReadingTime();
    
    // Add click effects to news cards
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            console.log(`Clicked on: ${title}`);
        });
    });
    
    // Make CTA button pulse for attention
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.style.transform = 'scale(1.05)';
            setTimeout(() => {
                ctaButton.style.transform = 'scale(1)';
            }, 500);
        }, 3000);
    }
};

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    console.log("Mobile menu toggled - feature coming soon!");
}
