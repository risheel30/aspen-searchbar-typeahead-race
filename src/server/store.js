const seedItems = [
  { id: 'apple-001', name: 'Apple', category: 'fruit' },
  { id: 'apricot-002', name: 'Apricot', category: 'fruit' },
  { id: 'avocado-003', name: 'Avocado', category: 'fruit' },
  { id: 'banana-004', name: 'Banana', category: 'fruit' },
  { id: 'blueberry-005', name: 'Blueberry', category: 'fruit' },
  { id: 'cherry-006', name: 'Cherry', category: 'fruit' },
  { id: 'mango-007', name: 'Mango', category: 'fruit' },
  { id: 'orange-008', name: 'Orange', category: 'fruit' },
  { id: 'peach-009', name: 'Peach', category: 'fruit' },
  { id: 'pear-010', name: 'Pear', category: 'fruit' }
];

const state = {
  items: seedItems.map((it) => ({ ...it }))
};

export const store = {
  search(q) {
    if (!q || q.length === 0) return state.items.map((it) => ({ ...it }));
    const lower = q.toLowerCase();
    return state.items
      .filter((it) => it.name.toLowerCase().includes(lower))
      .map((it) => ({ ...it }));
  },
  resetTo(items) {
    state.items = (items ?? seedItems).map((it) => ({ ...it }));
  },
  get _raw() {
    return state;
  }
};
