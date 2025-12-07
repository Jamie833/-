import React, { useState } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { RecipeCard } from './components/RecipeCard';
import { generateRecipe } from './services/gemini';
import { Recipe } from './types';
import { Loader2, ChefHat, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddIngredient = (item: string) => {
    if (!ingredients.includes(item)) {
      setIngredients([...ingredients, item]);
    }
  };

  const handleRemoveIngredient = (item: string) => {
    setIngredients(ingredients.filter((i) => i !== item));
  };

  const handleGenerate = async () => {
    if (ingredients.length === 0) return;

    setLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const result = await generateRecipe(ingredients);
      setRecipe(result);
    } catch (err) {
      console.error(err);
      setError('AI大厨正在休息，请稍后再试或检查您的网络连接。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-stone-800 pb-12">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Intro Section */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            今天吃什么？
          </h2>
          <p className="text-stone-600">
            告诉我您冰箱里有什么，我为您定制一道地道家常菜。
          </p>
        </div>

        {/* Input Section */}
        <section className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
          <IngredientInput
            ingredients={ingredients}
            onAdd={handleAddIngredient}
            onRemove={handleRemoveIngredient}
          />

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleGenerate}
              disabled={ingredients.length === 0 || loading}
              className={`
                group relative flex items-center justify-center gap-2 px-8 py-3 rounded-full text-lg font-bold transition-all duration-300
                ${
                  ingredients.length === 0 || loading
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                    : 'bg-china-red text-white hover:bg-red-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                }
              `}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  大厨正在构思并绘制菜谱...
                </>
              ) : (
                <>
                  <ChefHat className="w-5 h-5" />
                  开始烹饪
                </>
              )}
            </button>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        {/* Result Section */}
        {recipe && (
          <div className="animate-fade-in-up">
            <RecipeCard recipe={recipe} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;