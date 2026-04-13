const jsonFilePath = "./data.todo.json";

let list: string[] = await loadFromFile();

async function loadFromFile(): Promise<string[]> {
  try {
    const file = Bun.file(jsonFilePath);
    const content = await file.text();
    return JSON.parse(content) as string[];
  } catch (error: any) {
    if (error.code === "ENOENT") return [];
    return [];
  }
}

async function saveToFile() {
  await Bun.write(jsonFilePath, JSON.stringify(list));
}

async function addItem(item: string) {
  list.push(item);
  await saveToFile();
}

async function getItems() {
  return list;
}

async function updateItem(index: number, newItem: string) {
  if (index < 0 || index >= list.length) {
    throw new Error("Index fora dos limites");
  }
  list[index] = newItem;
  await saveToFile();
}

async function removeItem(index: number) {
  if (index < 0 || index >= list.length) {
    throw new Error("Index fora dos limites");
  }
  list.splice(index, 1);
  await saveToFile();
}

async function clearItems() {
  list = [];
  await saveToFile();
}

export default {
  addItem,getItems,updateItem,removeItem,clearItems,
};