export interface UserBook {
  id: string;
  name: string;
  author: string;
  photo: string;
  description: string | null;
}

export type UserBookInput = Omit<UserBook, "id">;

export interface CatalogBook extends UserBook {
  owner: {
    id: string;
    fullName: string;
  };
}

export interface BookDetails extends UserBook {
  owner: {
    id: string;
    fullName: string;
    email?: string;
  };
}

export type Role = "USER" | "ADMIN";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export type SortValue = "name-asc" | "name-desc" | null;

export interface BooksPage {
  books: CatalogBook[];
  total: number;
  page: number;
  totalPages: number;
}

export interface AdminUser extends User {
  createdAt: string;
  booksCount: number;
}

export type AdminUserInput = Pick<AdminUser, "fullName" | "email" | "role">;

export interface NewAdminUserInput extends AdminUserInput {
  password: string;
}

export interface AdminBook extends UserBook {
  owner: {
    id: string;
    fullName: string;
    email: string;
  };
}

export interface AdminBookInput extends UserBookInput {
  ownerId: string;
}
