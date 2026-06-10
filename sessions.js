const sessions = {};

module.exports = {
  get(id) {
    return sessions[id];
  },
  set(id, value) {
    sessions[id] = value;
  },
  clear(id) {
    delete sessions[id];
  }
};