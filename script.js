// ===== Recipe Blog Application =====

// Sample recipes data with ratings
let recipes = [
    {
        id: 1,
        name: "Classic Chocolate Chip Cookies",
        category: "dessert",
        servings: 24,
        cookTime: 25,
        description: "Delicious homemade chocolate chip cookies with crispy edges and chewy centers.",
        ingredients: ["2 1/4 cups flour", "1 tsp baking soda", "1 tsp salt", "1 cup butter", "3/4 cup sugar", "3/4 cup brown sugar", "2 eggs", "2 tsp vanilla extract", "2 cups chocolate chips"],
        instructions: ["Preheat oven to 375°F", "Mix flour, baking soda, and salt in a small bowl", "In a large bowl, beat butter and sugars until creamy", "Add eggs and vanilla to the mixture", "Gradually blend in the flour mixture", "Stir in chocolate chips", "Drop rounded tablespoons onto ungreased baking sheets", "Bake for 9-12 minutes or until golden brown"],
        author: "Sarah Johnson",
        ratings: [5, 4, 5, 4, 5],
        image: "🍪"
    },
    {
        id: 2,
        name: "Spaghetti Carbonara",
        category: "dinner",
        servings: 4,
        cookTime: 20,
        description: "Traditional Italian pasta with creamy sauce made from eggs, cheese, and pancetta.",
        ingredients: ["1 lb spaghetti", "4 oz pancetta", "4 eggs", "2 cups Parmesan cheese", "2 cloves garlic", "Salt and pepper to taste"],
        instructions: ["Cook spaghetti in salted boiling water until al dente", "Dice pancetta and cook in a large skillet until crispy", "Whisk eggs with grated Parmesan cheese", "Drain spaghetti and add to the pancetta", "Remove from heat and quickly stir in egg mixture", "The heat will cook the eggs creating a creamy sauce", "Season with salt and pepper", "Serve immediately"],
        author: "Marco Rossi",
        ratings: [5, 5, 4, 5],
        image: "🍝"
    },
    {
        id: 3,
        name: "Fluffy Pancakes",
        category: "breakfast",
        servings: 4,
        cookTime: 15,
        description: "Light and fluffy pancakes perfect for a weekend breakfast with your favorite toppings.",
        ingredients: ["2 cups all-purpose flour", "2 tbsp sugar", "2 tsp baking powder", "1 tsp salt", "2 cups milk", "2 eggs", "2 tbsp melted butter"],
        instructions: ["Mix flour, sugar, baking powder, and salt in a bowl", "In another bowl, whisk milk, eggs, and melted butter", "Combine wet and dry ingredients until just mixed", "Heat a greased griddle or skillet over medium heat", "Pour batter onto hot surface in circles", "Cook until bubbles form on top (about 2 minutes)", "Flip and cook until golden brown on the other side", "Serve warm with your favorite toppings"],
        author: "Emily Chen",
        ratings: [5, 5, 4, 4, 5, 5],
        image: "🥞"
    },
    {
        id: 4,
        name: "Grilled Salmon with Lemon",
        category: "dinner",
        servings: 2,
        cookTime: 18,
        description: "Fresh grilled salmon fillets with a zesty lemon and herb flavor.",
        ingredients: ["2 salmon fillets", "2 lemons", "2 tbsp olive oil", "Fresh herbs (dill, parsley)", "Garlic", "Salt and pepper"],
        instructions: ["Preheat grill to medium-high heat", "Brush salmon with olive oil and season with salt and pepper", "Place lemon slices on the grill grates", "Place salmon skin-side down on lemon slices", "Grill for 8-10 minutes until cooked through", "Top with fresh herbs and serve with lemon wedges"],
        author: "David Martinez",
        ratings: [5, 5, 5, 4],
        image: "🐟"
    },
    {
        id: 5,
        name: "Caesar Salad",
        category: "lunch",
        servings: 4,
        cookTime: 10,
        description: "Crisp romaine lettuce with creamy Caesar dressing and crunchy croutons.",
        ingredients: ["2 heads romaine lettuce", "1/2 cup Parmesan cheese", "1 cup croutons", "1 cup Caesar dressing", "Anchovies (optional)", "Black pepper"],
        instructions: ["Wash and chop romaine lettuce into bite-sized pieces", "Toss lettuce with Caesar dressing", "Top with croutons and shaved Parmesan", "Add anchovies if desired", "Season with black pepper", "Serve immediately"],
        author: "Lisa Anderson",
        ratings: [4, 4, 5],
        image: "🥗"
    },
    {
        id: 6,
        name: "Chocolate Brownies",
        category: "dessert",
        servings: 12,
        cookTime: 35,
        description: "Fudgy chocolate brownies that are sure to satisfy your chocolate cravings.",
        ingredients: ["3/4 cup butter", "8 oz dark chocolate", "2 cups sugar", "4 eggs", "1 tsp vanilla extract", "1 cup flour", "1/2 tsp salt", "1/2 tsp baking powder"],
        instructions: ["Preheat oven to 350°F", "Melt butter and chocolate together", "Stir in sugar, eggs, and vanilla", "Mix in flour, salt, and baking powder", "Pour batter into greased 9x13 pan", "Bake for 30-35 minutes", "Cool completely before cutting", "Cut into squares and serve"],
        author: "Jessica White",
        ratings: [5, 5, 4, 5, 5],
        image: "🍫"
    }
];

// Get DOM elements
const recipesList = document.getElementById('recipesList');
const searchInput = document.getElementById('searchInput');
const addRecipeModal = document.getElementById('addRecipeModal');
const recipeDetailModal = document.getElementById('recipeDetailModal');
const recipeForm = document.getElementById('recipeForm');
const addRecipeBtn = document.getElementById('addRecipeBtn');
const closeModal = document.getElementById('closeModal');
const closeDetailModal = document.getElementById('closeDetailModal');
const cancelBtn = document.getElementById('cancelBtn');
const navButtons = document.querySelectorAll('.nav-btn');
const noResults = document.getElementById('noResults');

let currentFilter = 'all';

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes(recipes);
    setupEventListeners();
    loadFromLocalStorage();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Category filter buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterAndSearch();
        });
    });

    // Search functionality
    searchInput.addEventListener('input', filterAndSearch);

    // Add recipe modal
    addRecipeBtn.addEventListener('click', openAddRecipeModal);
    closeModal.addEventListener('click', closeAddRecipeModal);
    cancelBtn.addEventListener('click', closeAddRecipeModal);
    recipeForm.addEventListener('submit', submitRecipe);

    // Close recipe detail modal
    closeDetailModal.addEventListener('click', closeRecipeDetailModal);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === addRecipeModal) closeAddRecipeModal();
        if (e.target === recipeDetailModal) closeRecipeDetailModal();
    });
}

// ===== Recipe Rendering =====
function renderRecipes(recipesToRender) {
    recipesList.innerHTML = '';

    if (recipesToRender.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    recipesToRender.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesList.appendChild(recipeCard);
    });
}

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';

    const avgRating = calculateAverageRating(recipe.ratings);

    card.innerHTML = `
        <div class="recipe-image">${recipe.image}</div>
        <div class="recipe-content">
            <div class="recipe-header">
                <div>
                    <div class="recipe-title">${recipe.name}</div>
                    <span class="recipe-category">${recipe.category}</span>
                </div>
            </div>
            <div class="recipe-meta">
                <span>👥 ${recipe.servings} servings</span>
                <span>⏱️ ${recipe.cookTime} min</span>
            </div>
            <p class="recipe-description">${recipe.description}</p>
            <div class="recipe-footer">
                <div class="recipe-author">by ${recipe.author}</div>
                <div class="rating-display">
                    <span class="stars">${generateStarDisplay(avgRating, false)}</span>
                    <span class="rating-count">(${recipe.ratings.length})</span>
                </div>
            </div>
        </div>
    `;

    card.addEventListener('click', () => openRecipeDetail(recipe));
    return card;
}

function generateStarDisplay(rating, clickable = false) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        const isFilledClass = i <= Math.round(rating) ? 'filled' : 'empty';
        starsHTML += `<span class="star ${isFilledClass}">★</span>`;
    }
    return starsHTML;
}

function calculateAverageRating(ratings) {
    if (ratings.length === 0) return 0;
    return ratings.reduce((a, b) => a + b, 0) / ratings.length;
}

// ===== Filtering and Search =====
function filterAndSearch() {
    const searchTerm = searchInput.value.toLowerCase();

    let filtered = recipes;

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(recipe => recipe.category === currentFilter);
    }

    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(recipe => {
            const matchesName = recipe.name.toLowerCase().includes(searchTerm);
            const matchesIngredients = recipe.ingredients.some(ing =>
                ing.toLowerCase().includes(searchTerm)
            );
            const matchesDescription = recipe.description.toLowerCase().includes(searchTerm);
            return matchesName || matchesIngredients || matchesDescription;
        });
    }

    renderRecipes(filtered);
}

// ===== Modal Functions =====
function openAddRecipeModal() {
    addRecipeModal.classList.add('show');
    recipeForm.reset();
}

function closeAddRecipeModal() {
    addRecipeModal.classList.remove('show');
}

function openRecipeDetail(recipe) {
    const detail = document.getElementById('recipeDetail');
    document.getElementById('detailRecipeName').textContent = recipe.name;

    const avgRating = calculateAverageRating(recipe.ratings);

    detail.innerHTML = `
        <div class="detail-meta">
            <div class="meta-item">
                <span class="meta-label">👥 Servings</span>
                <span class="meta-value">${recipe.servings}</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">⏱️ Cook Time</span>
                <span class="meta-value">${recipe.cookTime} min</span>
            </div>
            <div class="meta-item">
                <span class="meta-label">📂 Category</span>
                <span class="meta-value" style="text-transform: capitalize;">${recipe.category}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>📝 Description</h3>
            <p>${recipe.description}</p>
        </div>

        <div class="detail-section">
            <h3>🥘 Ingredients</h3>
            <ul class="ingredients-list">
                ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
        </div>

        <div class="detail-section">
            <h3>👨‍🍳 Instructions</h3>
            <ol class="instructions-list">
                ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
            </ol>
        </div>

        <div class="detail-section">
            <div class="rating-section">
                <h4>⭐ Rate This Recipe</h4>
                <div class="rating-stars" id="detailRatingStars">
                    ${generateInteractiveStars(recipe.id)}
                </div>
                <div class="rating-stats">
                    Average Rating: <strong>${avgRating.toFixed(1)}</strong> / 5 
                    <br>
                    (${recipe.ratings.length} ${recipe.ratings.length === 1 ? 'rating' : 'ratings'})
                </div>
            </div>
        </div>

        <div style="padding-top: 15px; border-top: 1px solid #eee;">
            <small>👨‍🍳 <strong>Submitted by:</strong> ${recipe.author}</small>
        </div>
    `;

    // Add click handlers to interactive stars
    const stars = document.querySelectorAll('#detailRatingStars .star');
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            rateRecipe(recipe.id, index + 1);
        });
    });

    recipeDetailModal.classList.add('show');
}

function closeRecipeDetailModal() {
    recipeDetailModal.classList.remove('show');
}

function generateInteractiveStars(recipeId) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        starsHTML += `<span class="star empty" data-rating="${i}">★</span>`;
    }
    return starsHTML;
}

// ===== Rating Functionality =====
function rateRecipe(recipeId, rating) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (recipe) {
        recipe.ratings.push(rating);
        saveToLocalStorage();

        // Update the detail view
        const stars = document.querySelectorAll('#detailRatingStars .star');
        stars.forEach((star, index) => {
            star.classList.remove('filled', 'empty');
            star.classList.add(index < rating ? 'filled' : 'empty');
        });

        // Update rating stats
        const avgRating = calculateAverageRating(recipe.ratings);
        const statsText = document.querySelector('.rating-stats');
        statsText.innerHTML = `
            Average Rating: <strong>${avgRating.toFixed(1)}</strong> / 5 
            <br>
            (${recipe.ratings.length} ${recipe.ratings.length === 1 ? 'rating' : 'ratings'})
        `;
    }
}

// ===== Add Recipe Functionality =====
function submitRecipe(e) {
    e.preventDefault();

    const newRecipe = {
        id: recipes.length + 1,
        name: document.getElementById('recipeName').value,
        category: document.getElementById('category').value,
        servings: parseInt(document.getElementById('servings').value),
        cookTime: parseInt(document.getElementById('cookTime').value),
        description: document.getElementById('description').value,
        ingredients: document.getElementById('ingredients').value.split(',').map(i => i.trim()),
        instructions: document.getElementById('instructions').value.split('\n').map(i => i.trim()).filter(i => i),
        author: document.getElementById('authorName').value,
        ratings: [],
        image: getRandomEmoji()
    };

    recipes.push(newRecipe);
    saveToLocalStorage();
    closeAddRecipeModal();
    filterAndSearch();

    // Show success message
    showNotification('Recipe added successfully!');
}

function getRandomEmoji() {
    const emojis = ['🍕', '🍔', '🍜', '🥗', '🍱', '🌮', '🥘', '🍛', '🍲', '🥙', '🍝', '🥟'];
    return emojis[Math.floor(Math.random() * emojis.length)];
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Local Storage =====
function saveToLocalStorage() {
    localStorage.setItem('recipes', JSON.stringify(recipes));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('recipes');
    if (stored) {
        try {
            const storedRecipes = JSON.parse(stored);
            // Keep sample recipes and add any stored ones
            recipes = [...recipes, ...storedRecipes.slice(6)];
        } catch (e) {
            console.error('Error loading from localStorage:', e);
        }
    }
}

// ===== Add animations to CSS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
