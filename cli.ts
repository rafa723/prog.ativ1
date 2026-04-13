import todo from "./core";

const command = process.argv[2];

if (command === "add") {
  const item = process.argv[3];

  if (!item) {
    console.error("Faltou o item");
    process.exit(1);
  }

  await todo.addItem(item);
  console.log("Item adicionado!");
  process.exit(0);
}

if (command === "list") {
  const items = await todo.getItems();

  console.log("Lista:");
  items.forEach((item, index) => {
    console.log(`${index}: ${item}`);
  });

  process.exit(0);
}

if (command === "update") {
  const index = Number(process.argv[3]);
  const newItem = process.argv[4];

  if (isNaN(index) || !newItem) {
    console.error("Uso: update <index> <item>");
    process.exit(1);
  }

  await todo.updateItem(index, newItem);
  console.log("Atualizado!");
  process.exit(0);
}

if (command === "remove") {
  const index = Number(process.argv[3]);

  if (isNaN(index)) {
    console.error("Uso: remove <index>");
    process.exit(1);
  }

  await todo.removeItem(index);
  console.log("Removido!");
  process.exit(0);
}

if (command === "clear") {
  await todo.clearItems();
  console.log("Lista limpa!");
  process.exit(0);
}

console.log("Comando inválido. Use: add, list, update, remove");
process.exit(1);


