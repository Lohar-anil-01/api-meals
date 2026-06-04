import { useEffect, useState } from "react";
import Header from "./components/Header";
import MealCard from "./components/MealCard";
import MealModal from "./components/MealModal";
import SkeletonLoader from "./components/SkeletonLoader";
import EmptyState from "./components/EmptyState";
import "./App.css";

function App() {
  const [mealsList, setMealsList] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [sortBy, setSortBy] = useState("default");

  // Selected Meal for Modal Details Drawer
  const [selectedMeal, setSelectedMeal] = useState(null);

  async function loadMeals(signal) {
    try {
      setStatus("loading");
      setError("");
      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/meals",
        { signal },
      );

      const data = await response.json();
      if (data && data.data && data.data.data) {
        setMealsList(data.data.data);
        setStatus("success");
      } else {
        throw new Error("Invalid response format from API.");
      }
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message || "Something went wrong while fetching recipes.");
      setStatus("error");
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    // Defer loading to prevent synchronous state updates in the effect mount phase
    Promise.resolve().then(() => {
      loadMeals(controller.signal);
    });

    return () => {
      controller.abort();
    };
  }, []);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedArea("All Areas");
    setSortBy("default");
  };

  // Filter & Sort Logic
  const filteredMeals = mealsList
    .filter((meal) => {
      // 1. Filter by Search Query (Meal name, Area, Category, Tags or first 5 Ingredients)
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchesName = meal.strMeal?.toLowerCase().includes(query);
        const matchesCategory = meal.strCategory?.toLowerCase().includes(query);
        const matchesArea = meal.strArea?.toLowerCase().includes(query);
        const matchesTags = meal.strTags?.toLowerCase().includes(query);

        // Search ingredients
        let matchesIngredients = false;
        for (let i = 1; i <= 8; i++) {
          const ing = meal[`strIngredient${i}`];
          if (ing && ing.toLowerCase().includes(query)) {
            matchesIngredients = true;
            break;
          }
        }

        if (
          !matchesName &&
          !matchesCategory &&
          !matchesArea &&
          !matchesTags &&
          !matchesIngredients
        ) {
          return false;
        }
      }

      // 2. Filter by Selected Category
      if (selectedCategory !== "All") {
        if (meal.strCategory !== selectedCategory) return false;
      }

      // 3. Filter by Selected Area
      if (selectedArea !== "All Areas") {
        if (meal.strArea !== selectedArea) return false;
      }

      return true;
    })
    .sort((a, b) => {
      // 4. Sort Logic
      if (sortBy === "alphabetical") {
        return a.strMeal.localeCompare(b.strMeal);
      }
      if (sortBy === "category") {
        return a.strCategory.localeCompare(b.strCategory);
      }
      if (sortBy === "area") {
        return a.strArea.localeCompare(b.strArea);
      }
      return 0; // default order
    });

  return (
    <div className="app-container">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedArea={selectedArea}
        setSelectedArea={setSelectedArea}
        sortBy={sortBy}
        setSortBy={setSortBy}
        mealsCount={filteredMeals.length}
      />

      <main className="main-content">
        {status === "loading" && <SkeletonLoader />}

        {status === "error" && (
          <div className="error-panel glass">
            <span className="error-icon">⚠️</span>
            <h3>Failed to load recipes</h3>
            <p className="error-message">{error}</p>
            <button className="btn btn-primary" onClick={() => loadMeals()}>
              Try Again
            </button>
          </div>
        )}

        {status === "success" && (
          <>
            {filteredMeals.length === 0 ? (
              <EmptyState onReset={handleResetFilters} />
            ) : (
              <div className="meals-grid">
                {filteredMeals.map((meal) => (
                  <MealCard
                    key={meal.idMeal || meal.id}
                    meal={meal}
                    onViewRecipe={setSelectedMeal}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Detail Modal Dialog */}
      {selectedMeal && (
        <MealModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
      )}

      {/* Premium Footer */}
      <footer className="app-footer-bar">
        <p>
          &copy; {new Date().getFullYear()} Gourmet Hub. Exquisite Recipes
          Curated with Passion.
        </p>
      </footer>
    </div>
  );
}

export default App;
