const fs = require('fs');
let fileContent = fs.readFileSync('src/store.ts', 'utf-8');

fileContent = fileContent.replace('interface AppState {', 'interface AppState {\n  compareList: string[];\n  toggleCompare: (productId: string) => void;\n  clearCompare: () => void;');
fileContent = fileContent.replace('user: null,', 'user: null,\n  compareList: [],\n  toggleCompare: (productId) => set((state) => ({\n    compareList: state.compareList.includes(productId)\n      ? state.compareList.filter(id => id !== productId)\n      : state.compareList.length < 4 ? [...state.compareList, productId] : state.compareList\n  })),\n  clearCompare: () => set({ compareList: [] }),');

fs.writeFileSync('src/store.ts', fileContent);
console.log('Store updated');
