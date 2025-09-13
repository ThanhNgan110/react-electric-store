export type TabKeys = 'todos' | 'posts' | 'users';

export interface Todo {
  id: number
  title: string
  completed: boolean
}

export interface Post {
  id: number
  title: string
  body: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
}