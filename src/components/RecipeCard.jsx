import React from 'react';

const RecipeCard = ({ recipe }) => {
  const { strMeal, strMealThumb, strCategory, strArea, strInstructions, strYoutube } = recipe;

  return (
    <div className="recipe-card">
      <img src={strMealThumb} alt={strMeal} className="recipe-image" />
      <div className="recipe-info">
        <h3>{strMeal}</h3>
        <p><strong>Категория:</strong> {strCategory} | <strong>Кухня:</strong> {strArea}</p>
        <p className="instructions">
          {strInstructions.length > 100 ? `${strInstructions.substring(0, 100)}...` : strInstructions}
        </p>
        <div className="recipe-links">
          {strYoutube && (
            <a href={strYoutube} target="_blank" rel="noopener noreferrer" className="btn">
              Смотреть на YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;