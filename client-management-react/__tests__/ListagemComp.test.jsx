import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ListagemComp from '../src/components/ListagemComp'
import * as clientService from '../src/services/clientService'

vi.mock('../src/services/clientService')

const mockClients = [
  { id: 1, name: 'João Silva', email: 'joao.silva@gmail.com', phone: '1111-1111', address: 'Rua das Flores, 123' },
  { id: 2, name: 'Maria Souza', email: 'maria.souza@hotmail.com', phone: '2222-2222', address: 'Av. Brasil, 45' },
]

beforeEach(() => {
  vi.clearAllMocks()
  window.confirm = vi.fn(() => true)
})

test('renderiza título e clientes iniciais da API', async () => {
  vi.mocked(clientService.getAllClients).mockResolvedValue({ data: mockClients })

  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )
  
  expect(screen.getByText('📋 Listagem de Clientes')).toBeInTheDocument()

  expect(await screen.findByText('João Silva')).toBeInTheDocument()
  expect(await screen.findByText('Maria Souza')).toBeInTheDocument()
})

test('filtra clientes corretamente', async () => {
  vi.mocked(clientService.getAllClients).mockResolvedValue({ data: mockClients })
  
  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )

  expect(await screen.findByText('João Silva')).toBeInTheDocument()

  const input = screen.getByPlaceholderText(/buscar por nome/i)
  fireEvent.change(input, { target: { value: 'Maria' } })

  expect(screen.getByText('Maria Souza')).toBeInTheDocument()
  expect(screen.queryByText('João Silva')).not.toBeInTheDocument()
})

test('edita e salva cliente', async () => {
  vi.mocked(clientService.getAllClients).mockResolvedValue({ data: mockClients })
  
  const updatedClient = { ...mockClients[0], name: 'João Atualizado' }
  vi.mocked(clientService.updateClient).mockResolvedValue({ data: updatedClient })

  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )

  const editButtons = await screen.findAllByText('✏️ Editar')
  fireEvent.click(editButtons[0])

  expect(await screen.findByText('Editar Cliente')).toBeInTheDocument()

  const inputNome = screen.getByLabelText('Nome:')
  fireEvent.change(inputNome, { target: { value: 'João Atualizado' } })
  fireEvent.click(screen.getByText('💾 Salvar'))

  expect(await screen.findByText('João Atualizado')).toBeInTheDocument()
  expect(screen.queryByText('João Silva')).not.toBeInTheDocument()
})

test('exclui cliente corretamente', async () => {
  vi.mocked(clientService.getAllClients).mockResolvedValue({ data: mockClients })
  vi.mocked(clientService.deleteClient).mockResolvedValue({})

  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )

  const deleteButtons = await screen.findAllByText('🗑️ Excluir')
  fireEvent.click(deleteButtons[0])

  expect(window.confirm).toHaveBeenCalled()

  await waitFor(() => {
    expect(screen.queryByText('João Silva')).not.toBeInTheDocument()
  })
})

test('exibe mensagem de erro ao falhar em buscar clientes', async () => {
  vi.mocked(clientService.getAllClients).mockRejectedValue(new Error('API Error'))

  render(
    <MemoryRouter>
      <ListagemComp />
    </MemoryRouter>
  )

  expect(await screen.findByText(/Não foi possível carregar os clientes/i)).toBeInTheDocument()
})