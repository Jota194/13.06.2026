import { useState, useEffect, useContext } from 'react';
import { CardPrato } from '../components/CardPrato';
import { FavoritosContext } from '../context/FavoritosContext';
import { getPratos, getCategorias } from '../services/api';
import './Cardapio.css';

export function Cardapio() {
  const [pratos, setPratos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const { adicionarFavorito, favoritos } = useContext(FavoritosContext);

  // Buscar dados da API quando o componente montar
  useEffect(() => {
    const carregarDados = async () => {
      try {
        setCarregando(true);
        setErro(null);

        // Fazer fetch dos pratos
        const pratosData = await getPratos();
        setPratos(pratosData);

        // Fazer fetch das categorias
        const categoriasData = await getCategorias();
        setCategorias(categoriasData);
      } catch (err) {
        setErro('Erro ao carregar o cardápio. Tente novamente mais tarde.');
        console.error(err);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, []);

  // Filtrar pratos por categoria
  const pratosFiltrados =
    categoriaSelecionada === 'Todos'
      ? pratos
      : pratos.filter((prato) => prato.categoria === categoriaSelecionada);

  // Handler para favoritar - recebe o prato completo
  const handleFavoritar = (prato) => {
    adicionarFavorito(prato);
  };

  if (carregando) {
    return (
      <main className="cardapio">
        <h1>Cardápio</h1>
        <div className="carregando">Carregando pratos...</div>
      </main>
    );
  }

  if (erro) {
    return (
      <main className="cardapio">
        <h1>Cardápio</h1>
        <div className="erro">{erro}</div>
      </main>
    );
  }

  return (
    <main className="cardapio">
      <div className="cardapio-header">
        <h1>🍝 Cardápio</h1>
        <p>Explore nossos pratos autênticos italianos</p>
      </div>

      {/* Filtros */}
      <section className="filtros">
        <div className="container">
          <button
            className={`btn-filtro ${categoriaSelecionada === 'Todos' ? 'ativo' : ''}`}
            onClick={() => setCategoriaSelecionada('Todos')}
          >
            Todos ({pratos.length})
          </button>
          {categorias.map((categoria) => {
            // Extrair o nome da categoria - pode ser string ou objeto
            const nomeCat = typeof categoria === 'string' ? categoria : categoria.nome;
            const count = pratos.filter((p) => p.categoria === nomeCat).length;
            return (
              <button
                key={nomeCat}
                className={`btn-filtro ${categoriaSelecionada === nomeCat ? 'ativo' : ''}`}
                onClick={() => setCategoriaSelecionada(nomeCat)}
              >
                {nomeCat} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Lista de Pratos */}
      <section className="pratos-container">
        <div className="container">
          {pratosFiltrados.length === 0 ? (
            <div className="vazio">
              <p>Nenhum prato encontrado nesta categoria.</p>
            </div>
          ) : (
            <div className="pratos-grid">
              {pratosFiltrados.map((prato) => (
                <CardPrato
                  key={prato.id}
                  id={prato.id}
                  nome={prato.nome}
                  descricao={prato.descricao}
                  preco={prato.preco}
                  imagem={prato.imagem}
                  categoria={prato.categoria}
                  disponivel={prato.disponivel}
                  onFavoritar={handleFavoritar}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Resumo de Favoritos */}
      {favoritos.length > 0 && (
        <section className="favoritos-resumo">
          <div className="container">
            <h2>Seus Favoritos ❤️</h2>
            <p>{favoritos.length} prato(s) marcado(s) como favorito</p>
            <div className="favoritos-mini-grid">
              {favoritos.map((fav) => (
                <div key={fav.id} className="favorito-item">
                  <span>{fav.nome}</span>
                  <span className="preco">R$ {fav.preco.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
