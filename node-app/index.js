const express = require('express');
const redis = require('redis');

const app = express();
app.disable("x-powered-by");

const client = redis.createClient({
  url: 'redis://redis-server:6379'
});

client.on('error', (err) => {
  console.error('Redis Client Error', err);
});

(async () => {
  await client.connect();

  const exists = await client.exists('visits');
  if (!exists) {
    await client.set('visits', 0);
  }
})();

app.get('/', async (req, res) => {
  let visits = await client.get('visits');
  visits = parseInt(visits) + 1;
  await client.set('visits', visits);
  res.send('Number of visits is ' + visits);
});

app.listen(8081, () => {
  console.log('Service at port 8081');
});
