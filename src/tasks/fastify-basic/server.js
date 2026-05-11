import fastify from 'fastify';

const app = fastify({ logger: true })

app.get('/', async() => {
    return { message: 'Server is running' }
  });

app.get('/health', async() => {
    return {
      status: 'ok',
      uptime: process.uptime()
    }
  });

app.get('/time', async() => {
    return {
      iso: new Date().toISOString(),
      unix: Date.now()
    }
  });

app.listen({ port: 3000 })

const gracefulShutdown = async() => {
  try {
      await app.close();
      process.exit(0)
  } catch (err) {
    process.exit(1);
  }
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);