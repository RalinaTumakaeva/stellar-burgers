import constructorSlice, {
  addIngredient,
  removeIngredient,
  removeIngredientAll,
} from '../constructor-slice';

describe('Тестирование constructorSlice', () => {
  it('должен вернуть начальное состояние при неизвестном экшене', () => {
    const result = constructorSlice(undefined, { type: 'UNKNOWN' });

    expect(result).toEqual({
      bun: null,
      ingredients: [],
    });
  });

  it('должен добавить булку', () => {
    const bun = { _id: '1', name: 'Булка', type: 'bun', price: 100 };
    const action = { type: addIngredient.type, payload: bun };
    const state = constructorSlice(undefined, action);

    expect(state.bun).toEqual(expect.objectContaining({ name: 'Булка' }));
    expect(state.ingredients).toEqual([]);
  });

  it('должен добавить начинку', () => {
    const ingredient = { _id: '1', name: 'Котлета', type: 'sauce', price: 100 };
    const action = { type: addIngredient.type, payload: ingredient };
    const state = constructorSlice(undefined, action);

    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toEqual(expect.objectContaining({ name: 'Котлета' }));
  });

  it('должен удалить ингредиент по id', () => {
    const ingredient = {
      id: 'unique-id-1',
      _id: '643d69a5c3f7b9001cfa0941',
      type: 'main',
      name: 'Биокотлета из марсианской Магнолии',
      proteins: 420,
      calories: 4242,
      fat: 142,
      carbohydrates: 242,
      price: 424,
      image: 'https://code.s3.yandex.net/react/code/meat-01.png',
      image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
      image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
    };
    const initialState = {
      bun: null,
      ingredients: [ingredient],
    };
    const action = { type: removeIngredient.type, payload: 'unique-id-1' };
    const state = constructorSlice(initialState, action);

    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });

  it('должен очистить конструктор', () => {
    const initialState = {
      bun: {
        id: '',
        _id: '643d69a5c3f7b9001cfa0941',
        type: 'main',
        name: 'Биокотлета из марсианской Магнолии',
        proteins: 420,
        calories: 4242,
        fat: 142,
        carbohydrates: 242,
        price: 424,
        image: 'https://code.s3.yandex.net/react/code/meat-01.png',
        image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
        image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
      },
      ingredients: [
        {
          id: '',
          _id: '643d69a5c3f7b9001cfa093e',
          type: 'main',
          name: 'Филе Люминесцентного тетраодонтимформа',
          proteins: 44,
          calories: 643,
          fat: 26,
          carbohydrates: 85,
          price: 988,
          image: 'https://code.s3.yandex.net/react/code/meat-03.png',
          image_mobile: 'https://code.s3.yandex.net/react/code/meat-03-mobile.png',
          image_large: 'https://code.s3.yandex.net/react/code/meat-03-large.png',
          __v: 0,
        },
      ],
    };
    const action = { type: removeIngredientAll.type };
    const state = constructorSlice(initialState, action);
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });
});