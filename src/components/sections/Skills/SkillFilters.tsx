import type { ChangeEvent } from "react";

import type { SkillFilter, SortOrder } from "../../../types/skill";

type SkillFiltersProps = {
  search: string;
  category: SkillFilter;
  sortOrder: SortOrder;
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onCategoryChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  onSortOrderChange: () => void;
};

const SkillFilters = ({
  search,
  category,
  sortOrder,
  onSearchChange,
  onCategoryChange,
  onSortOrderChange,
}: SkillFiltersProps) => {
  const sortButtonText =
    sortOrder === "asc" ? "Сортировка: А–Я" : "Сортировка: Я–А";

  return (
    <div className="skills__filters">
      <input
        className="skills__search"
        type="search"
        value={search}
        onChange={onSearchChange}
        placeholder="Поиск навыка..."
        aria-label="Поиск навыка"
      />

      <select
        className="skills__category"
        value={category}
        onChange={onCategoryChange}
        aria-label="Фильтр по категории"
      >
        <option value="all">Все категории</option>
        <option value="language">Языки и веб</option>
        <option value="frontend">Frontend</option>
        <option value="tools">Инструменты</option>
        <option value="team">Дизайн и команда</option>
      </select>

      <button
        className="skills__sort-button"
        type="button"
        onClick={onSortOrderChange}
      >
        {sortButtonText}
      </button>
    </div>
  );
};

export default SkillFilters;
