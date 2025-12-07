import React, { useState, useRef } from 'react';
import { Plus, X, Search } from 'lucide-react';

interface IngredientInputProps {
  ingredients: string[];
  onAdd: (item: string) => void;
  onRemove: (item: string) => void;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({
  ingredients,
  onAdd,
  onRemove,
}) => {
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onAdd(inputVal.trim());
      setInputVal('');
      inputRef.current?.focus();
    }
  };

  const recommendedIngredients = ['鸡蛋', '番茄', '猪肉', '土豆', '青椒', '豆腐', '鸡胸肉', '茄子'];

  return (
    <div className="w-full">
      <div className="mb-4">
        <label htmlFor="ingredient-input" className="block text-sm font-medium text-stone-700 mb-2">
          您有哪些食材？
        </label>
        <form onSubmit={handleSubmit} className="relative">
          <input
            ref={inputRef}
            type="text"
            id="ingredient-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="输入食材名称，按回车添加..."
            className="w-full pl-10 pr-12 py-3 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-china-red/50 focus:border-china-red outline-none transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!inputVal.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-china-red text-white rounded-lg hover:bg-red-800 disabled:opacity-50 disabled:hover:bg-china-red transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Selected Ingredients Tags */}
      <div className="flex flex-wrap gap-2 min-h-[40px]">
        {ingredients.length === 0 && (
          <p className="text-sm text-stone-400 italic py-2">
            暂无食材，请在上方添加，或点击下方推荐食材。
          </p>
        )}
        {ingredients.map((ing) => (
          <span
            key={ing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 font-medium text-sm animate-fade-in"
          >
            {ing}
            <button
              onClick={() => onRemove(ing)}
              className="hover:bg-orange-200 rounded-full p-0.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
      </div>

      {/* Quick Add Recommendations */}
      <div className="mt-6">
        <p className="text-xs text-stone-500 mb-3 uppercase tracking-wider font-bold">常见食材</p>
        <div className="flex flex-wrap gap-2">
          {recommendedIngredients.map((item) => (
            <button
              key={item}
              onClick={() => onAdd(item)}
              disabled={ingredients.includes(item)}
              className={`
                px-3 py-1 rounded-md text-sm border transition-colors
                ${
                  ingredients.includes(item)
                    ? 'bg-stone-100 text-stone-400 border-stone-100 cursor-default'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-china-red hover:text-china-red'
                }
              `}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};