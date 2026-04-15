let mass = document.createElement('ul');
    document.body.append(mass);
let a = prompt("Введите число элементов в списке", "");
for(i=0; i<a;i++ ){
    let text = prompt("Введите текст", "");
    let yes = document.createElement('li');
    yes.textContent = text;
    mass.append(yes);
}

let data = {
      "Рыбы": {
        "форель": {},
        "лосось": {}
      },

      "Деревья": {
        "Огромные": {
          "секвойя": {},
          "дуб": {}
        },
        "Цветковые": {
          "яблоня": {},
          "магнолия": {}
        }
      }
    };
 function createTree(container, obj) {
      container.append(createTreeDom(obj));
    }
function createTreeDom(obj) {
      if (!Object.keys(obj).length) return;

      let ul = document.createElement('ul');

      for (let rock in obj) {
        let li = document.createElement('li');
        li.innerHTML = rock;

        let Chill = createTreeDom(obj[rock]);
        if (Chill) {
          li.append(Chill);
        }

        ul.append(li);
      }

      return ul;
    }

    let container = document.getElementById('container');
    createTree(container, data);
