import { useState, type ChangeEvent, type FormEvent } from "react";

import type { SkillCategory } from "../../../types/skill";

type AddSkillFormProps = {
  onAddSkill: (
    skillName: string,
    category: SkillCategory,
  ) => boolean | Promise<boolean>;
  isLoading?: boolean;
  isError?: boolean;
  isSuccess?: boolean;
  reset?: () => void;
};

const AddSkillForm = ({
  onAddSkill,
  isLoading = false,
  isError = false,
  isSuccess = false,
  reset,
}: AddSkillFormProps) => {
  const [newSkill, setNewSkill] = useState("");
  const [category, setCategory] = useState<SkillCategory>("frontend");

  const handleNewSkillChange = (event: ChangeEvent<HTMLInputElement>) => {
    reset?.();
    setNewSkill(event.currentTarget.value);
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    reset?.();
    setCategory(event.currentTarget.value as SkillCategory);
  };

  const handleAddSkill = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading || !newSkill.trim()) return;

    const isAdded = await onAddSkill(newSkill, category);

    if (isAdded) {
      setNewSkill("");
    }
  };

  return (
    <form className="skills__add" onSubmit={handleAddSkill}>
      <input
        className="skills__add-input"
        type="text"
        value={newSkill}
        onChange={handleNewSkillChange}
        placeholder="Например, React"
        aria-label="Название нового навыка"
        disabled={isLoading}
      />

      <select
        className="skills__category"
        value={category}
        onChange={handleCategoryChange}
        aria-label="Категория нового навыка"
        disabled={isLoading}
      >
        <option value="language">Языки и веб</option>
        <option value="frontend">Frontend</option>
        <option value="tools">Инструменты</option>
        <option value="team">Дизайн и команда</option>
      </select>

      <button
        className="skills__add-button"
        type="submit"
        disabled={isLoading || !newSkill.trim()}
      >
        {isLoading ? "Добавление..." : "Добавить навык"}
      </button>

      {isError ? (
        <p className="skills__error">
          Не удалось добавить навык. Попробуйте ещё раз.
        </p>
      ) : isSuccess ? (
        <p className="skills__success">Навык успешно добавлен!</p>
      ) : null}
    </form>
  );
};

export default AddSkillForm;
