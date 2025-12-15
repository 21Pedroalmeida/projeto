import React, { useState, useEffect } from 'react';
import {
  Package,
  Archive,
  Bell,
  CheckCircle,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Edit2,
  Trash2,
  Download,
  XCircle,
} from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

const SistemaCadastro = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [currentPage, setCurrentPage] = useState('equipamentos');
  const [menuOpen, setMenuOpen] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  const [equipamentos, setEquipamentos] = useState([]);
  const [almoxarifado, setAlmoxarifado] = useState([]);
  const [avisos, setAvisos] = useState([]);

  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (loggedIn && token) {
      loadEquipamentos();
      loadAlmoxarifado();
      loadAvisos();
    }
  }, [loggedIn, token]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setToken(data.token);
        setLoggedIn(true);
        setUsername(data.user.nome);
      } else {
        alert(data.message || 'Erro ao fazer login');
      }
    } catch (error) {
      alert('Erro de conexão com o servidor');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setToken('');
    setUsername('');
    setPassword('');
  };

  const loadEquipamentos = async () => {
    try {
      const response = await fetch(`${API_URL}/equipamentos`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setEquipamentos(data);
    } catch (error) {
      console.error('Erro ao carregar equipamentos:', error);
    }
  };

  const loadAlmoxarifado = async () => {
    try {
      const response = await fetch(`${API_URL}/almoxarifado`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setAlmoxarifado(data);
    } catch (error) {
      console.error('Erro ao carregar almoxarifado:', error);
    }
  };

  const loadAvisos = async () => {
    try {
      const response = await fetch(`${API_URL}/avisos`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setAvisos(data);
    } catch (error) {
      console.error('Erro ao carregar avisos:', error);
    }
  };

  const saveEquipamento = async () => {
    setLoading(true);
    try {
      const url = editingItem
        ? `${API_URL}/equipamentos/${editingItem.id}`
        : `${API_URL}/equipamentos`;
      const method = editingItem ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await loadEquipamentos();
        closeModal();
        alert(editingItem ? 'Equipamento atualizado!' : 'Equipamento criado!');
      }
    } catch (error) {
      alert('Erro ao salvar equipamento');
    }
    setLoading(false);
  };

  const deleteEquipamento = async (id) => {
    if (!window.confirm('Deseja realmente deletar este equipamento?')) return;

    try {
      const response = await fetch(`${API_URL}/equipamentos/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        await loadEquipamentos();
        alert('Equipamento deletado!');
      }
    } catch (error) {
      alert('Erro ao deletar equipamento');
    }
  };

  const saveAlmoxarifado = async () => {
    setLoading(true);
    try {
      const url = editingItem
        ? `${API_URL}/almoxarifado/${editingItem.id}`
        : `${API_URL}/almoxarifado`;
      const method = editingItem ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await loadAlmoxarifado();
        closeModal();
        alert(editingItem ? 'Item atualizado!' : 'Item criado!');
      }
    } catch (error) {
      alert('Erro ao salvar item');
    }
    setLoading(false);
  };

  const deleteAlmoxarifado = async (id) => {
    if (!window.confirm('Deseja realmente deletar este item?')) return;

    try {
      const response = await fetch(`${API_URL}/almoxarifado/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        await loadAlmoxarifado();
        alert('Item deletado!');
      }
    } catch (error) {
      alert('Erro ao deletar item');
    }
  };

  const saveAviso = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/avisos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await loadAvisos();
        closeModal();
        alert('Aviso criado!');
      }
    } catch (error) {
      alert('Erro ao criar aviso');
    }
    setLoading(false);
  };

  const deleteAviso = async (id) => {
    if (!window.confirm('Deseja realmente deletar este aviso?')) return;

    try {
      const response = await fetch(`${API_URL}/avisos/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        await loadAvisos();
        alert('Aviso deletado!');
      }
    } catch (error) {
      alert('Erro ao deletar aviso');
    }
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);

    if (item) {
      setFormData(item);
    } else {
      if (type === 'equipamento') {
        setFormData({
          nome: '',
          patrimonio: '',
          setor: '',
          status: 'Disponível',
          dataAquisicao: '',
          valor: 0,
          observacoes: '',
          responsavel: '',
        });
      } else if (type === 'almoxarifado') {
        setFormData({
          item: '',
          quantidade: 0,
          unidade: '',
          localizacao: '',
          estoqueMinimo: 0,
          valorUnitario: 0,
        });
      } else if (type === 'aviso') {
        setFormData({ titulo: '', descricao: '', tipo: 'info' });
      }
    }

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const exportarExcel = async () => {
    try {
      const response = await fetch(`${API_URL}/equipamentos/exportar`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `equipamentos_${
        new Date().toISOString().split('T')[0]
      }.xlsx`;
      a.click();
    } catch (error) {
      alert('Erro ao exportar');
    }
  };

  const filteredEquipamentos = equipamentos.filter(
    (eq) =>
      eq.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.patrimonio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.setor?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAlmoxarifado = almoxarifado.filter(
    (item) =>
      item.item?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.localizacao?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Disponível':
        return 'bg-green-100 text-green-800';
      case 'Em Uso':
        return 'bg-blue-100 text-blue-800';
      case 'Manutenção':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTipoAvisoColor = (tipo) => {
    switch (tipo) {
      case 'info':
        return 'bg-blue-100 border-blue-500 text-blue-800';
      case 'alerta':
        return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'sucesso':
        return 'bg-green-100 border-green-500 text-green-800';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">
              Sistema de Cadastro
            </h1>
            <p className="text-gray-600 mt-2">Faça login para continuar</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Usuário
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Digite seu usuário"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Digite sua senha"
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {loading ? 'ENTRANDO...' : 'ENTRAR'}
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Use: admin / 123 para testar
          </p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'equipamentos', icon: Package, label: 'Equipamentos' },
    { id: 'almoxarifado', icon: Archive, label: 'Almoxarifado' },
    { id: 'avisos', icon: Bell, label: 'Avisos' },
    { id: 'disponiveis', icon: CheckCircle, label: 'Disponíveis' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <div
        className={`${
          menuOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-gray-800 to-gray-900 text-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {menuOpen && <h2 className="text-xl font-bold">Sistema</h2>}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setSearchTerm('');
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
                currentPage === item.id
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <item.icon size={20} />
              {menuOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition text-gray-300 hover:text-white"
          >
            <LogOut size={20} />
            {menuOpen && <span>Sair</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">
            {menuItems.find((item) => item.id === currentPage)?.label}
          </h1>
          <span className="text-sm text-gray-600">
            Bem-vindo, <strong>{username}</strong>
          </span>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {currentPage === 'equipamentos' && (
            <div className="space-y-4">
              <div className="flex gap-4 items-center flex-wrap">
                <div className="flex-1 relative min-w-64">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Buscar equipamentos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button
                  onClick={() => openModal('equipamento')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Plus size={20} />
                  Novo
                </button>
                <button
                  onClick={exportarExcel}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Download size={20} />
                  Exportar
                </button>
              </div>

              <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Nome
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Patrimônio
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Setor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Data
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredEquipamentos.map((eq) => (
                      <tr key={eq.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium">{eq.nome}</td>
                        <td className="px-6 py-4">{eq.patrimonio}</td>
                        <td className="px-6 py-4">{eq.setor}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                              eq.status
                            )}`}
                          >
                            {eq.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">{eq.dataAquisicao}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => openModal('equipamento', eq)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteEquipamento(eq.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {currentPage === 'almoxarifado' && (
            <div className="space-y-4">
              <div className="flex gap-4 items-center flex-wrap">
                <div className="flex-1 relative min-w-64">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Buscar itens..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button
                  onClick={() => openModal('almoxarifado')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Plus size={20} />
                  Novo Item
                </button>
              </div>

              <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Item
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Quantidade
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Unidade
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Localização
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Mínimo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAlmoxarifado.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium">{item.item}</td>
                        <td
                          className={`px-6 py-4 font-bold ${
                            item.quantidade < item.estoqueMinimo
                              ? 'text-red-600'
                              : ''
                          }`}
                        >
                          {item.quantidade}
                        </td>
                        <td className="px-6 py-4">{item.unidade}</td>
                        <td className="px-6 py-4">{item.localizacao}</td>
                        <td className="px-6 py-4">{item.estoqueMinimo}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => openModal('almoxarifado', item)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteAlmoxarifado(item.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {currentPage === 'avisos' && (
            <div className="space-y-4">
              <button
                onClick={() => openModal('aviso')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Plus size={20} />
                Novo Aviso
              </button>

              <div className="space-y-3">
                {avisos.map((aviso) => (
                  <div
                    key={aviso.id}
                    className={`border-l-4 p-4 rounded-lg ${getTipoAvisoColor(
                      aviso.tipo
                    )}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{aviso.titulo}</h3>
                        <p className="mt-1">{aviso.descricao}</p>
                        <p className="text-sm mt-2 opacity-75">
                          Por: {aviso.usuario} - {aviso.dataCriacao}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteAviso(aviso.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentPage === 'disponiveis' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-500 text-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">Disponíveis</h3>
                  <p className="text-4xl font-bold">
                    {
                      equipamentos.filter((eq) => eq.status === 'Disponível')
                        .length
                    }
                  </p>
                </div>
                <div className="bg-blue-500 text-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">Em Uso</h3>
                  <p className="text-4xl font-bold">
                    {equipamentos.filter((eq) => eq.status === 'Em Uso').length}
                  </p>
                </div>
                <div className="bg-yellow-500 text-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">Manutenção</h3>
                  <p className="text-4xl font-bold">
                    {
                      equipamentos.filter((eq) => eq.status === 'Manutenção')
                        .length
                    }
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-bold mb-4">
                  Equipamentos Disponíveis
                </h3>
                <div className="space-y-2">
                  {equipamentos
                    .filter((eq) => eq.status === 'Disponível')
                    .map((eq) => (
                      <div
                        key={eq.id}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
                      >
                        <div>
                          <p className="font-semibold">{eq.nome}</p>
                          <p className="text-sm text-gray-600">
                            {eq.patrimonio} - {eq.setor}
                          </p>
                        </div>
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
                          Alocar
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                {editingItem ? 'Editar' : 'Novo'}{' '}
                {modalType === 'equipamento'
                  ? 'Equipamento'
                  : modalType === 'almoxarifado'
                  ? 'Item'
                  : 'Aviso'}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {modalType === 'equipamento' && (
                <>
                  <input
                    type="text"
                    placeholder="Nome"
                    value={formData.nome || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, nome: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Patrimônio"
                    value={formData.patrimonio || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, patrimonio: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Setor"
                    value={formData.setor || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, setor: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <select
                    value={formData.status || 'Disponível'}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="Disponível">Disponível</option>
                    <option value="Em Uso">Em Uso</option>
                    <option value="Manutenção">Manutenção</option>
                  </select>
                  <input
                    type="date"
                    placeholder="Data de Aquisição"
                    value={formData.dataAquisicao || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dataAquisicao: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Valor"
                    value={formData.valor || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, valor: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Responsável"
                    value={formData.responsavel || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, responsavel: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <textarea
                    placeholder="Observações"
                    value={formData.observacoes || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, observacoes: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    rows="3"
                  />
                  <button
                    onClick={saveEquipamento}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                  >
                    {loading ? 'Salvando...' : 'Salvar'}
                  </button>
                </>
              )}

              {modalType === 'almoxarifado' && (
                <>
                  <input
                    type="text"
                    placeholder="Item"
                    value={formData.item || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, item: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Quantidade"
                    value={formData.quantidade || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, quantidade: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Unidade (ex: UN, KG, L)"
                    value={formData.unidade || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, unidade: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Localização"
                    value={formData.localizacao || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, localizacao: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Estoque Mínimo"
                    value={formData.estoqueMinimo || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        estoqueMinimo: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Valor Unitário"
                    value={formData.valorUnitario || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        valorUnitario: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button
                    onClick={saveAlmoxarifado}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                  >
                    {loading ? 'Salvando...' : 'Salvar'}
                  </button>
                </>
              )}

              {modalType === 'aviso' && (
                <>
                  <input
                    type="text"
                    placeholder="Título"
                    value={formData.titulo || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, titulo: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <textarea
                    placeholder="Descrição"
                    value={formData.descricao || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, descricao: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    rows="4"
                  />
                  <select
                    value={formData.tipo || 'info'}
                    onChange={(e) =>
                      setFormData({ ...formData, tipo: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="info">Informação</option>
                    <option value="alerta">Alerta</option>
                    <option value="sucesso">Sucesso</option>
                  </select>
                  <button
                    onClick={saveAviso}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                  >
                    {loading ? 'Criando...' : 'Criar Aviso'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SistemaCadastro;
