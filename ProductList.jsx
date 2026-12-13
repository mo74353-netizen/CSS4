import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const categoriesData = [
  {
    category: 'Purificadoras de Aire',
    plants: [
      {
        name: 'Lengua de Suegra',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=500&q=80',
        description: 'Resistente, de bajo riego y excelente para interiores.',
        cost: '$15',
      },
      {
        name: 'Espatifilo',
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas verdes brillantes y flores blancas elegantes.',
        cost: '$18',
      },
      {
        name: 'Poto Dorado',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80',
        description: 'Trepadora fácil de cuidar para estantes o macetas colgantes.',
        cost: '$12',
      },
      {
        name: 'Cinta o Malamadre',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80',
        description: 'Adapta bien a luz indirecta y brota con rapidez.',
        cost: '$11',
      },
      {
        name: 'Palma Areca',
        image: 'https://images.unsplash.com/photo-1600411831735-5d60f3207d79?auto=format&fit=crop&w=500&q=80',
        description: 'Aporta volumen tropical y frescura visual.',
        cost: '$28',
      },
      {
        name: 'Drácena Marginata',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=500&q=80',
        description: 'Porte vertical estilizado ideal para salas y oficinas.',
        cost: '$24',
      },
    ],
  },
  {
    category: 'Follaje Tropical',
    plants: [
      {
        name: 'Monstera Deliciosa',
        image: 'https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas fenestradas icónicas de gran impacto decorativo.',
        cost: '$26',
      },
      {
        name: 'Calathea Orbifolia',
        image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas redondeadas con rayas plateadas y envés morado.',
        cost: '$22',
      },
      {
        name: 'Ficus Lyrata',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas grandes en forma de violín para espacios luminosos.',
        cost: '$34',
      },
      {
        name: 'Helecho Boston',
        image: 'https://images.unsplash.com/photo-1587334274327-17a717265156?auto=format&fit=crop&w=500&q=80',
        description: 'Frondas frondosas que prefieren humedad ambiental.',
        cost: '$16',
      },
      {
        name: 'Filodendro Rojo',
        image: 'https://images.unsplash.com/photo-1620127807580-990c3c245570?auto=format&fit=crop&w=500&q=80',
        description: 'Brotes rojizos que contrastan con el follaje maduro.',
        cost: '$20',
      },
      {
        name: 'Alocasia Polly',
        image: 'https://images.unsplash.com/photo-1612363148951-15f16817648f?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas oscuras con nervaduras marcadas de aspecto escultural.',
        cost: '$25',
      },
    ],
  },
  {
    category: 'Bajo Mantenimiento',
    plants: [
      {
        name: 'Zamioculca',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=500&q=80',
        description: 'Tolera poca luz y riegos espaciados sin perder vigor.',
        cost: '$19',
      },
      {
        name: 'Hoya Carnosa',
        image: 'https://images.unsplash.com/photo-1509423350716-9f2f975e2fe8?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas carnosas cerosas y floración en ramilletes.',
        cost: '$17',
      },
      {
        name: 'Peperomia Obtusifolia',
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80',
        description: 'Compacta y fácil de mantener en escritorios o repisas.',
        cost: '$13',
      },
      {
        name: 'Aglaonema Plata',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=500&q=80',
        description: 'Patrones plateados resistentes a condiciones interiores variadas.',
        cost: '$21',
      },
      {
        name: 'Sansevieria Cylindrica',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80',
        description: 'Tallos cilíndricos firmes y cuidado mínimo.',
        cost: '$16',
      },
      {
        name: 'Maranta Tricolor',
        image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=500&q=80',
        description: 'Hojas estampadas que se pliegan ligeramente por la noche.',
        cost: '$18',
      },
    ],
  },
];

function ProductList({ onGoHome }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isInCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  return (
    <div>
      <nav className="navbar">
        <button type="button" onClick={onGoHome}>
          Inicio
        </button>
        <button type="button" onClick={() => setShowCart(false)}>
          Plantas
        </button>
        <button type="button" onClick={() => setShowCart(true)}>
          Carrito ({totalQuantity})
        </button>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {categoriesData.map((group) => (
            <section key={group.category}>
              <h2>{group.category}</h2>
              <div className="plants-grid">
                {group.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img src={plant.image} alt={plant.name} width="140" />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p>{plant.cost}</p>
                      <button
                        type="button"
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
