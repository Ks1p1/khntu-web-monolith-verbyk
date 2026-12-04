import { AppError } from '../utils/AppError';

export interface Category {
  id: number;
  name: string;
}

export class CategoryService {
  private categories: Category[] = [
    { id: 1, name: 'Ноутбуки та компʼютери' },
    { id: 2, name: 'Смартфони та гаджети' }
  ];

  getAll(): Category[] {
    return this.categories;
  }

  getById(id: number): Category {
    const category = this.categories.find((c) => c.id === id);
    if (!category) {
      throw new AppError('Категорію не знайдено', 404);
    }
    return category;
  }

  create(data: { name: string }): Category {
    const nextId =
      this.categories.length > 0 ? Math.max(...this.categories.map((c) => c.id)) + 1 : 1;
    const newCategory: Category = {
      id: nextId,
      name: data.name
    };
    this.categories.push(newCategory);
    return newCategory;
  }
}
