

let menuList = document.querySelector('.menuList');
let count = document.querySelector('.count');
let summa = document.querySelector('.summa');
let orderList = document.querySelector('.orderList');

function createMenu(pro) {
  return `
    <div class="foodCard" onclick="clickFood(event)" data-pro='${JSON.stringify(pro)}'>
      <img src="${pro.img}" class="foodImg">
      <div>
        <div>${pro.title}</div>
        <div>${pro.price} som</div>
      </div>
    </div>
  `;
}

function renderMenu(renPro) {
  let items = [];
  renPro.map((el) => {
    items.push(createMenu(el));
  });
  menuList.innerHTML = items.join('');
}

renderMenu(menuFood);


function clickFood(event) {
  let card = JSON.parse(event.currentTarget.dataset.pro);
  let index = second.findIndex((el) => el.id === card.id);
  if (index === -1) {
    second.push({ ...card, san: 1 });
  } else {
    second[index].san++;
    second[index].price += card.price;
  }
  renderList(second);
  updateInfo();
}


function createList(list) {
  return `
    <li>
      <div>${list.title}</div>
      <div>${list.san}</div>
      <div>${list.price}</div>
      <div class="remove" onclick="removeItem(${list.id})">X</div>
    </li>
  `;
}


function renderList(menu) {
  let items = [];
  menu.map((el) => {
    items.push(createList(el));
  });
  orderList.innerHTML = items.join('');
}


function removeItem(id) {
  let index = second.findIndex((el) => el.id === id); 
  if (index !== -1) { 
    second.splice(index, 1); 
  }
  renderList(second);
  updateInfo();
}

function updateInfo() {
  let totalCount = 0;
  let totalSum = 0;
  second.forEach((item) => {
    totalCount += item.san;
    totalSum += item.price;
  });

  count.innerHTML = totalCount;
  summa.innerHTML = totalSum;
}






















// removeItem(id) — удаляет товар из корзины по id:

// findIndex находит индекс товара в массиве second.

// splice(index, 1) — удаляет один элемент по найденному индексу.

// Затем заново рендерим список и обновляем информационные поля (count и summa).

// updateInfo() — пересчитывает общее количество и сумму по текущему массиву second:

// Обнуляет totalCount и totalSum.

// forEach по каждому элементу корзины: суммирует san в totalCount и price в totalSum.

// После подсчёта записывает значения в DOM: count.innerHTML и summa.innerHTML