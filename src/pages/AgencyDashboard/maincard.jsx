import { useState } from 'react';
import CardBox from './card';

const MainCardList = () => {
  const [cards, setCards] = useState([
    { id: 1, text: 'Card One' },
    { id: 2, text: 'Card Two' },
    { id: 3, text: 'Card Three' },
    { id: 4, text: 'Card Four' },
    { id: 5, text: 'Card FIVE' },
  ]);

  const moveCard = (fromIndex, toIndex) => {
    const updated = [...cards];
    const [movedCard] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, movedCard);
    setCards(updated);
  };

  return (
    <div className='row'>
      {cards?.map((card, index) => (
        <div className='col-md-4'>
          <CardBox
            id={card.id}
            index={index}
            text={card.text}
            moveCard={moveCard}
          />
        </div>
      ))}
    </div>
  );
};

export default MainCardList;
