import { memo, useState, type ChangeEvent } from "react";

import type { Skill, SkillCategory } from "../../../types/skill";

type SkillItemProps = {
  skill: Skill;
  onDeleteSkill: (skillId: number) => void | Promise<boolean>;
  onUpdateSkill: (
    skillId: number,
    skillName: string,
  ) => boolean | Promise<boolean>;
  onUpdateSkillCategory: (
    skillId: number,
    skillCategory: SkillCategory,
  ) => void;
};

const SkillItem = ({
  skill,
  onDeleteSkill,
  onUpdateSkill,
  onUpdateSkillCategory,
}: SkillItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [skillName, setSkillName] = useState(skill.name);
  const [isSaving, setIsSaving] = useState(false);
  const [updateError, setUpdateError] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(false);

  const handleSkillNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSkillName(event.currentTarget.value);
  };

  const handleEditClick = () => {
    setSkillName(skill.name);
    setUpdateError(false);
    setIsEditing(true);
  };

  const handleDeleteSkill = async () => {
    try {
      setIsDeleting(true);
      setDeleteError(false);

      const isDeleted = await onDeleteSkill(skill.id);

      if (isDeleted === false) {
        setDeleteError(true);
      }
    } catch (error) {
      console.error("Ошибка удаления навыка:", error);
      setDeleteError(true);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdateSkill = async () => {
    try {
      setIsSaving(true);
      setUpdateError(false);

      const isUpdated = await onUpdateSkill(skill.id, skillName);

      if (isUpdated) {
        setIsEditing(false);
      } else {
        setUpdateError(true);
      }
    } catch (error) {
      console.error("Ошибка изменения навыка:", error);
      setUpdateError(true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onUpdateSkillCategory(skill.id, event.currentTarget.value as SkillCategory);
  };

  return (
    <li className="skills__item">
      {isEditing ? (
        <div className="skills__edit">
          <input
            className="skills__edit-input"
            value={skillName}
            disabled={isSaving}
            onChange={handleSkillNameChange}
            aria-label={`Название навыка ${skill.name}`}
          />

          <button
            className="skills__save-button"
            type="button"
            disabled={isSaving}
            onClick={handleUpdateSkill}
          >
            {isSaving ? "Сохранение..." : "Сохранить"}
          </button>

          {updateError && (
            <span className="skills__error">Не удалось обновить навык.</span>
          )}
        </div>
      ) : (
        <div className="skills__info">
          <span className="skills__name">{skill.name}</span>

          <button
            className="skills__edit-button"
            type="button"
            onClick={handleEditClick}
          >
            Изменить
          </button>
        </div>
      )}

      <select
        className="skills__category-select"
        value={skill.category}
        onChange={handleCategoryChange}
        aria-label={`Категория навыка ${skill.name}`}
      >
        <option value="language">Языки и веб</option>
        <option value="frontend">Frontend</option>
        <option value="tools">Инструменты</option>
        <option value="team">Дизайн и команда</option>
      </select>

      <button
        className="skills__delete-button"
        type="button"
        disabled={isDeleting}
        onClick={handleDeleteSkill}
      >
        {isDeleting ? "Удаление..." : "Удалить"}
      </button>

      {deleteError && (
        <span className="skills__error">Не удалось удалить навык.</span>
      )}
    </li>
  );
};

export default memo(SkillItem);
