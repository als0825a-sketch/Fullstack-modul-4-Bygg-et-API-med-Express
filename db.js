const content = [];

export default {
  
  add(item) {
    content.push(item);
    return item;
  },

  
  update(id, updates) {
    const index = content.findIndex(item => item.id === id);
    if (index === -1) return null;

    content[index] = { ...content[index], ...updates };
    return content[index];
  },

  
  getAll() {
    return content;
  },

  
  getById(id) {
    return content.find(item => item.id === id) || null;
  },

  
  allMovies() {
    return content.filter(item => item.type.toLowerCase() === 'movie');
  },

  
  allSeries() {
    return content.filter(item => item.type.toLowerCase() === 'series');
  },

  
  sortAscending(items) {
    return [...items].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  },

  
  sortDescending(items) {
    return [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
    allWithStatus(status){
    return content.filter(item => item.status.toLowerCase() === status.toLowerCase());
    },



    delete(id)


};


