import { useContext } from 'react';
import { FavoritosContext } from '../context/FavoritosContext';
import './CardPrato.css';

export function CardPrato({
  id,
  nome,
  descricao,
  preco,
  imagem,
  categoria,
  disponivel,
  onFavoritar,
}) {
  const { isFavorito } = useContext(FavoritosContext);
  const isFav = isFavorito(id);

  const handleFavoritar = () => {
    onFavoritar({
      id,
      nome,
      descricao,
      preco,
      imagem,
      categoria,
      disponivel,
    });
  };

  return (
    <div className={`card-prato ${!disponivel ? 'indisponivel' : ''}`}>
      <div className="card-imagem-container">
        <img src={imagem} alt={nome} className="card-imagem" />
        {!disponivel && <span className="badge-indisponivel">Indisponível</span>}
      </div>

      <div className="card-conteudo">
        <div className="card-header">
          <h3 className="card-nome">{nome}</h3>
          <button
            className={`btn-favoritar ${isFav ? 'ativo' : ''}`}
            onClick={handleFavoritar}
            disabled={!disponivel}
            title={isFav ? 'Remover de favoritos' : 'Adicionar aos favoritos'}
          >
            {isFav ? '❤️' : '🤍'}
          </button>
        </div>

        <p className="card-categoria">{categoria}</p>
        <p className="card-descricao">{descricao}</p>

        <div className="card-footer">
          <span className="card-preco">R$ {preco.toFixed(2)}</span>
          <button
            className="btn-pedir"
            disabled={!disponivel}
            onClick={() => alert('Funcionalidade de pedido em desenvolvimento')}
          >
            Pedir
          </button>
        </div>
      </div>
    </div>
  );
}
