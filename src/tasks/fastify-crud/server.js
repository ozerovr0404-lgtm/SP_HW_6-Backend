import fastify from "fastify";

const app = fastify({ logger: true });

const categories = [];
const products = [];
const users = [];

let categoryId = 1;

function createCategory(data) {
  return {
    id: categoryId++,
    name: data.name,
    description: data.description || null
  }
};

let productId = 1;

function createProduct(data) {
  return {
    id: productId++,
    name: data.name,
    price: data.price,
    categoryId: data.categoryId,
    inStock: data.inStock ?? true,
    createdAt: new Date().toISOString()
  }
};

let userId = 1;

function createUser(data) {
  return {
    id: userId++,
    name: data.name,
    email: data.email,
    role: data.role || 'customer',
    createdAt: new Date().toISOString()
  }
};

app.get('/api/categories', async() => {
  return categories
});

app.get('/api/categories/:id', async(req, rep) => {
  const { id } = req.params;
  const category = categories.find(c => c.id === Number(id));
  if (!category) {
    return rep.code(404).send({error: 'Category not found'});
  }

  return category;
});

app.post('/api/categories', {
  schema: {
    body: {
      type: 'object',
      required: ['name'],
      properties: {
        name: {type: 'string', maxLength: 50},
        description: {type: 'string', maxLength: 300}
      }
    }
  }
}, async(req) => {
  const category = createCategory(req.body);
  categories.push(category);
  return category;
});

app.put('/api/categories/:id', {
  schema: {
    body: {
      type: 'object',
      required: ['name'],
      properties: {
        name: {type: 'string', maxLength: 50},
        description: {type: 'string', maxLength: 300}
      }
    }
  }
}, async(req, rep) => {
  const {id} = req.params;

  const category = categories.find(c => c.id === Number(id));

  if (!category) {
    return rep.code(404).send({error: 'Category not found' });
  }

  category.name = req.body.name;
  category.description = req.body.description;

  return category;
});

app.delete('/api/categories/:id', async(req, rep) => {
  const {id} = req.params;

  const hasProduct = product.some(p => p.categoryId === Number(id));
  if (hasProduct) {
    return rep.code(400).send({message: 'Category has products'});
  }

  const index = categories.findIndex(c => c.id === Number(id));
  if (index === -1) {
    return rep.code(404).send({error: 'Category not found'})
  };

  categories.splice(index, 1);

  return {success: true};
});

app.get('/api/products', async() => {

  const {categoryId, inStock} = req.query;

  let result = [...products];

  if (categoryId !== undefined) {
    result = result.filter(p => p.category === Number(categoryId));
  }

  if (inStock !== undefined) {
    result = result.filter(p => p.inStock === (inStock === 'true'));
  }

  return result;
});

app.get('/api/products/:id', async(req, rep) => {
  const {id} = req.params;
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return rep.code(404).send({error: 'Product not found'});
  }

  return product;
});

app.post('/api/products', {
  schema: {
    body: {
      type: 'object',
      required: ['name', 'price', 'categoryId'],
      properties: {
        name: {
          type: 'string',
          minLength: 1,
          maxLength: 200
        },
        price: {
          type: 'number',
          minimum: 0.01
        },
        categoryId: {
          type: 'integer'
        },
        inStock: { type: 'boolean'}
      }
    }
  }
}, async(req, rep) => {
  const {categoryId} = req.body;
  const categoryExists = categories.find(c => c.id === categoryId);
  if (!categoryExists) {
    return rep.code(400).send({error: 'Category not found'});
  }

  const product = createProduct(req.body);
  products.push(product);

  return product;
});

app.put('/api/products/:id', {
  schema: {
    body: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          minLength: 1,
          maxLength: 200
        },
        price: {
          type: 'number',
          minimum: 0.01
        },
        categoryId: {
          type: 'integer'
        },
        inStock: { type: 'boolean'}
      }
    }
  }
}, async(req, rep) => {
  const {id} = req.params;
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return rep.code(404).send({error: 'Product not found'});
  }

  const {name, price, categoryId, inStock} = req.body;
  const categoryExists = categories.find(c => c.id === categoryId);

  if (!categoryExists) {
    return rep.code(400).send({error: 'Category not found'});
  }

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (categoryId !== undefined) product.categoryId = categoryId;
  if (inStock !== undefined) product.inStock = inStock;

  return product;
});

app.delete('/api/products/:id', async(req, rep) => {
  const {id} = req.params;

  const index = products.findIndex(p => p.id === Number(id));
  if (index === -1) {
    return rep.code(404).send({error: 'Product not found'})
  }

  products.splice(index, 1);

  return {success: true};
});

app.get('/api/users', async() => {

  const {role} = req.query;

  let result = [...users];

  if (role !== undefined) {
    result = result.filter(
      u => u.role === (role === 'customer' || role === 'admin')
    );
  }

  return result;
});

app.get('/api/users/:id', async(req, rep) => {
  const { id } = req.params;
  const user = users.find(u => u.id === Number(id));

  if (!user) {
    return rep.code(404).send({error: 'User not found'});
  }

  return user;
});

app.post('/api/users', {
  schema: {
    body: {
      type: 'object',
      required: ['name', 'email'],
      properties: {
        name: {type: 'string', maxLength: 100},
        email: {type: 'string', format: 'email'},
        role: {type: 'string', enum: ['customer', 'admin'], default: 'customer'}
      }
    }
  }
}, async(req, rep) => {
  const exists = users.find(u => u.email === req.body.email);
  if (exists) {
    return rep.code(409).send({error: 'Email already exists'});
  }

  const user = createUser(req.body);
  users.push(user);
  return user;
});

app.put('/api/users/:id', {
  schema: {
    body: {
      type: 'object',
      properties: {
        name: {type: 'string', maxLength: 100},
        email: {type: 'string', format: 'email'},
        role: {type: 'string', enum: ['customer', 'admin'], default: 'customer'}
      }
    }
  }
}, async(req, rep) => {
  const { id } = req.params;
  const user = users.find(u => u.id === Number(id));
  if (!user) {
    return rep.code(404).send({error: 'User not found'});
  }

  const {name, email, role} = req.body;

  if (email !== undefined) {
    const emailExists = users.find(
      u => u.email === email && u.id !== user.id
    );

      if (emailExists) {
      return rep.code(409).send({error: 'Email already exists'});
    }
  }

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (role !== undefined) user.role = role;

  return user;
});

app.delete('/api/users/:id', async(req, rep) => {
  const {id} = req.params;
  const index = users.findIndex(u => u.id === Number(id));

  if (index === -1) {
    return rep.code(404).send({error: 'User not found'});
  }

  users.splice(index, 1);

  return {success: true};
})

app.get('/', async() => {
  return { message: 'Server is running' }
});

app.listen({ port: 3000 })