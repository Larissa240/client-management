import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ListagemComp from '../src/components/ListagemComp'

beforeEach(() => {
  localStorage.clear()
  window.confirm = vi.fn(() => true)
})

test('renderiza título e clientes iniciais', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  expect(screen.getByText('📋 Listagem de Clientes')).toBeInTheDocument()
  expect(screen.getByText('João Silva')).toBeInTheDocument()
  expect(screen.getByText('Maria Souza')).toBeInTheDocument()
})

test('filtra clientes corretamente', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  const input = screen.getByPlaceholderText(/buscar por nome/i)
  fireEvent.change(input, { target: { value: 'Maria' } })
  expect(screen.getByText('Maria Souza')).toBeInTheDocument()
  expect(screen.queryByText('João Silva')).toBeNull()
})

test('abre e fecha modal de edição', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  fireEvent.click(screen.getAllByText('✏️ Editar')[0])
  expect(screen.getByText('Editar Cliente')).toBeInTheDocument()
  fireEvent.click(screen.getByText('❌ Cancelar'))
  expect(screen.queryByText('Editar Cliente')).toBeNull()
})

test('edita e salva cliente', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  fireEvent.click(screen.getAllByText('✏️ Editar')[0])
  const inputNome = screen.getByLabelText('Nome:')
  fireEvent.change(inputNome, { target: { value: 'João Atualizado' } })
  fireEvent.click(screen.getByText('💾 Salvar'))
  expect(screen.queryByText('Editar Cliente')).toBeNull()
  expect(screen.getByText('João Atualizado')).toBeInTheDocument()
})

test('exclui cliente corretamente', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  fireEvent.click(screen.getAllByText('🗑️ Excluir')[0])
  expect(window.confirm).toHaveBeenCalled()
})

test('exibe mensagem quando nenhum cliente é encontrado', () => {
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  const input = screen.getByPlaceholderText(/buscar por nome/i)
  fireEvent.change(input, { target: { value: 'Inexistente' } })
  expect(screen.getByText('Nenhum cliente encontrado.')).toBeInTheDocument()
})
