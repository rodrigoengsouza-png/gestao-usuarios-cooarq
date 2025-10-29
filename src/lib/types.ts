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

export interface UserFormData {
  email: string
  nome: string
  sobrenome: string
  telefone?: string
  cargo?: string
  role: 'administrador' | 'gestor' | 'colaborador' | 'convidado'
  status: 'ativo' | 'inativo'
}

export const ROLES = {
  administrador: {
    label: 'Administrador',
    description: 'Acesso total ao sistema',
    color: 'bg-red-100 text-red-800'
  },
  gestor: {
    label: 'Gestor',
    description: 'Pode editar todos, exceto admins',
    color: 'bg-blue-100 text-blue-800'
  },
  colaborador: {
    label: 'Colaborador',
    description: 'Acesso a processos atribuídos',
    color: 'bg-green-100 text-green-800'
  },
  convidado: {
    label: 'Convidado',
    description: 'Apenas visualização',
    color: 'bg-gray-100 text-gray-800'
  }
} as const

export const STATUS_OPTIONS = {
  ativo: {
    label: 'Ativo',
    color: 'bg-green-100 text-green-800'
  },
  inativo: {
    label: 'Inativo',
    color: 'bg-red-100 text-red-800'
  }
} as const