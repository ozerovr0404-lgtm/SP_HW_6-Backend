import fastify from "fastify";

const app = fastify({logger: true});

app.get('/fast', async() => {
  return {message: 'I am fast'}
});

app.get('/slow', async() => {

  const TOTAL = 5000000000;
  const CHUNK = 100000000;

  let result = 0;
  let i = 1;

  return new Promise((resolve) => {
    function procChunk() {
      const end = Math.min(i + CHUNK, TOTAL);

      for (; i <= end; i++) {
        result += i;
      }

      if (i <= TOTAL) {
        setImmediate(procChunk);
      } else {
        resolve({ result: result });
      }
    }

    procChunk();
  });
});

app.listen({ port: 3000 });

// После того как добавили чанки, setImediate позволил 
// после отработки одного из чанков, выполнять серверу другой запрос (fast), 
// который был сделан после запуска первого (slow)
// Когда срабатывает setImmediate - мы отдам управление event loop.