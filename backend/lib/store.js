const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function filePath(name) {
  ensureDir();
  return path.join(DATA_DIR, `${name}.json`);
}

function readCollection(name, fallback = []) {
  const fp = filePath(name);
  if (!fs.existsSync(fp)) {
    writeCollection(name, fallback);
    return fallback;
  }
  try {
    const raw = fs.readFileSync(fp, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function writeCollection(name, data) {
  const fp = filePath(name);
  const tmp = `${fp}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, fp);
}

function appendItem(name, item) {
  const list = readCollection(name, []);
  const record = {
    id: crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(12).toString('hex'),
    createdAt: new Date().toISOString(),
    ...item
  };
  list.unshift(record);
  writeCollection(name, list);
  return record;
}

function updateItem(name, id, patch) {
  const list = readCollection(name, []);
  const idx = list.findIndex(x => x.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
  writeCollection(name, list);
  return list[idx];
}

function deleteItem(name, id) {
  const list = readCollection(name, []);
  const next = list.filter(x => x.id !== id);
  if (next.length === list.length) return false;
  writeCollection(name, next);
  return true;
}

module.exports = {
  readCollection,
  writeCollection,
  appendItem,
  updateItem,
  deleteItem
};
