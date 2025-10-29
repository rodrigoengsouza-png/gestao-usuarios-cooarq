import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para o banco de dados
export interface User {
  id: string
  email: string
  nome: string
  sobrenome: string
  telefone?: string
  cargo?: string
  avatar_url?: string
  role: 'administrador' | 'gestor' | 'colaborador' | 'convidado'
  status: 'ativo' | 'inativo'
  escritorio_id?: string
  created_at: string
  updated_at: string
}

export interface Processo {
  id: string
  titulo: string
  responsavel_id?: string
  status: string
  created_at: string
}

// Funções para usuários
export const userService = {
  // Listar todos os usuários
  async getUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('nome')
    
    if (error) throw error
    return data as User[]
  },

  // Buscar usuário por ID
  async getUserById(id: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as User
  },

  // Criar novo usuário
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('users')
      .insert([{
        ...userData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    if (error) throw error
    return data as User
  },

  // Atualizar usuário
  async updateUser(id: string, userData: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...userData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as User
  },

  // Excluir usuário
  async deleteUser(id: string) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Buscar usuários por termo
  async searchUsers(searchTerm: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .or(`nome.ilike.%${searchTerm}%,sobrenome.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%`)
      .order('nome')
    
    if (error) throw error
    return data as User[]
  },

  // Buscar processos do usuário
  async getUserProcesses(userId: string) {
    const { data, error } = await supabase
      .from('processos')
      .select('*')
      .eq('responsavel_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Processo[]
  }
}