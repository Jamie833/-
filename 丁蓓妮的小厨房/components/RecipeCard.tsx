import React from 'react';
import { Recipe } from '../types';
import { Clock, BarChart, Flame, Lightbulb, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <article className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100 transform transition-all hover:shadow-2xl">
      
      {/* Recipe Header */}
      <div className={`relative bg-stone-900 text-white overflow-hidden ${recipe.imageUrl ? 'h-80' : 'p-8'}`}>
        
        {/* Image Background */}
        {recipe.imageUrl && (
          <div className="absolute inset-0 z-0">
            <img 
              src={recipe.imageUrl} 
              alt={recipe.name} 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
            />
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          </div>
        )}

        {/* Fallback Pattern Background */}
        {!recipe.imageUrl && (
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ChefHat size={120} />
          </div>
        )}

        {/* Content */}
        <div className={`relative z-10 flex flex-col justify-end h-full ${recipe.imageUrl ? 'p-8' : ''}`}>
            <div className="flex items-center gap-2 text-china-gold mb-2 text-sm font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-china-red"></span>
                AI 大师推荐
            </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2 shadow-sm">
            {recipe.name}
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed italic font-serif line-clamp-2">
            “{recipe.description}”
          </p>
        </div>
      </div>

      {/* Meta Info Bar */}
      <div className="grid grid-cols-3 divide-x divide-stone-100 border-b border-stone-100 bg-stone-50">
        <div className="p-4 flex flex-col items-center justify-center text-center">
          <Clock className="w-5 h-5 text-stone-400 mb-1" />
          <span className="text-xs text-stone-500 uppercase">时间</span>
          <span className="font-semibold text-stone-800">{recipe.cookingTime}</span>
        </div>
        <div className="p-4 flex flex-col items-center justify-center text-center">
          <BarChart className="w-5 h-5 text-stone-400 mb-1" />
          <span className="text-xs text-stone-500 uppercase">难度</span>
          <span className={`font-semibold ${
            recipe.difficulty.includes('简单') || recipe.difficulty.includes('易') 
            ? 'text-green-600' 
            : recipe.difficulty.includes('中') 
                ? 'text-yellow-600' 
                : 'text-red-600'
          }`}>
            {recipe.difficulty}
          </span>
        </div>
        <div className="p-4 flex flex-col items-center justify-center text-center">
          <Flame className="w-5 h-5 text-stone-400 mb-1" />
          <span className="text-xs text-stone-500 uppercase">热量</span>
          <span className="font-semibold text-stone-800">{recipe.calories || 'N/A'}</span>
        </div>
      </div>

      <div className="p-6 md:p-8 grid md:grid-cols-12 gap-8">
        
        {/* Ingredients Column */}
        <div className="md:col-span-4 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center gap-2 border-b border-stone-100 pb-2">
              <span className="w-1 h-5 bg-china-red rounded-full"></span>
              主料
            </h3>
            <ul className="space-y-2">
              {recipe.mainIngredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between text-stone-700 text-sm group">
                  <span className="font-medium group-hover:text-china-red transition-colors">{ing.name}</span>
                  <span className="text-stone-500">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center gap-2 border-b border-stone-100 pb-2">
              <span className="w-1 h-5 bg-stone-400 rounded-full"></span>
              辅料 & 调味
            </h3>
            <ul className="space-y-2">
              {recipe.seasoningIngredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between text-stone-700 text-sm group">
                  <span className="font-medium group-hover:text-stone-900 transition-colors">{ing.name}</span>
                  <span className="text-stone-500">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Steps Column */}
        <div className="md:col-span-8">
          <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2 border-b border-stone-100 pb-2">
            <span className="w-1 h-5 bg-china-gold rounded-full"></span>
            烹饪步骤
          </h3>
          <div className="space-y-6">
            {recipe.steps.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-stone-100 text-stone-600 font-bold flex items-center justify-center text-sm border border-stone-200">
                  {idx + 1}
                </div>
                <p className="text-stone-700 leading-relaxed pt-1">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Chef's Tips */}
          <div className="mt-8 bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
            <Lightbulb className="w-6 h-6 text-amber-500 flex-shrink-0" />
            <div>
                <h4 className="font-bold text-amber-800 text-sm mb-1">大厨秘籍</h4>
                <p className="text-amber-700 text-sm leading-relaxed">
                {recipe.tips}
                </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};