import { useState, useEffect } from 'react';
import RecipeCard from './components/RecipeCard';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);


  const searchRecipes = async (searchQuery) => {
    setLoading(true);
    setSearched(true);
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
      const data = await response.json();

      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      searchRecipes(query);
    }
  };


  useEffect(() => {
    searchRecipes('chicken'); 
  }, []);

  return (
    <div className="container">
      <header>
        <h1>🍔 Recipe Finder</h1>
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            placeholder="Введите название блюда (например, pasta, beef)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Найти</button>
        </form>
      </header>

      <main>
        {loading ? (
          <p className="status-text">Загрузка рецептов...</p>
        ) : (
          <div className="recipes-grid">
            {recipes.length > 0 ? (
              recipes.map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} />
              ))
            ) : (
              searched && <p className="status-text">По вашему запросу ничего не найдено. 😢</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;