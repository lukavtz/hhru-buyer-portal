import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const orderPath = path.join(root, 'src', 'data', 'order.json');
const pdfPath = path.join(root, 'public', 'materials', 'invoice-demo.pdf');
const order = JSON.parse(fs.readFileSync(orderPath, 'utf8'));

const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };
const matched = order.items.filter(item => item.status === 'matched');
const pending = order.items.filter(item => item.status === 'pending');
const matchedTotal = matched.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0);

assert(order.number === '853933', `order number must be 853933, got ${order.number}`);
assert(order.totalCount === 10, `totalCount must be 10, got ${order.totalCount}`);
assert(order.processedCount === 9, `processedCount must be 9, got ${order.processedCount}`);
assert(order.items.length === order.totalCount, 'items length must equal totalCount');
assert(matched.length === order.processedCount, 'matched item count must equal processedCount');
assert(pending.length === 1 && pending[0].id === 10, 'item 10 must be the only pending item');
assert(matchedTotal === order.totalKopecks, `matched total must equal order total ${order.totalKopecks}, got ${matchedTotal}`);
assert(pending[0].lineTotalKopecks == null, 'pending item must not have line total');
assert(fs.existsSync(pdfPath), 'invoice-demo.pdf must exist');
assert(fs.statSync(pdfPath).size > 0, 'invoice-demo.pdf must not be empty');

if (failures.length) {
  console.error('Fixture verification failed');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Fixture verification passed: order ${order.number}, ${matched.length}/${order.items.length} matched, total ${order.totalKopecks} kopecks, invoice present.`);
}
