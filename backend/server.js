const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const configPath = path.join(__dirname, 'data', 'config.json');
const providersPath = path.join(__dirname, 'data', 'providers.json');
const clientsPath = path.join(__dirname, 'data', 'clients.json');
const warehousesPath = path.join(__dirname, 'data', 'warehouses.json');
const tasksPath = path.join(__dirname, 'data', 'tasks.json');
const usersPath = path.join(__dirname, 'data', 'users.json');
const assetsPath = path.join(__dirname, 'data', 'assets.json');

// Helper function to get the next ID
const getNextId = (items) => {
    if (items.length === 0) {
        return 1;
    }
    const maxId = items.reduce((max, item) => (item.id > max ? item.id : max), 0);
    return maxId + 1;
};

// GET endpoint to retrieve current configuration
app.get('/api/config', (req, res) => {
  fs.readFile(configPath, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error reading configuration file');
    }
    res.json(JSON.parse(data));
  });
});

// POST endpoint to update configuration
app.post('/api/config', (req, res) => {
  const newConfig = req.body;
  fs.writeFile(configPath, JSON.stringify(newConfig, null, 2), (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error writing configuration file');
    }
    res.send('Configuration updated successfully');
  });
});

// GET endpoint to retrieve providers
app.get('/api/providers', (req, res) => {
  fs.readFile(providersPath, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error reading providers file');
    }
    res.json(JSON.parse(data));
  });
});

// POST endpoint to add a new provider
app.post('/api/providers', (req, res) => {
  const newProvider = req.body;
  fs.readFile(providersPath, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error reading providers file');
    }
    const providers = JSON.parse(data);
    newProvider.id = getNextId(providers);
    providers.push(newProvider);
    fs.writeFile(providersPath, JSON.stringify(providers, null, 2), (err) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Error writing providers file');
      }
      res.send('Provider added successfully');
    });
  });
});

// GET endpoint to retrieve clients
app.get('/api/clients', (req, res) => {
    fs.readFile(clientsPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading clients file');
        }
        res.json(JSON.parse(data));
    });
});

// POST endpoint to add a new client
app.post('/api/clients', (req, res) => {
    const newClient = req.body;
    fs.readFile(clientsPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading clients file');
        }
        const clients = JSON.parse(data);
        newClient.id = getNextId(clients);
        clients.push(newClient);
        fs.writeFile(clientsPath, JSON.stringify(clients, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing clients file');
            }
            res.send('Client added successfully');
        });
    });
});

// GET endpoint to retrieve warehouses
app.get('/api/warehouses', (req, res) => {
    fs.readFile(warehousesPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading warehouses file');
        }
        res.json(JSON.parse(data));
    });
});

// POST endpoint to add a new warehouse
app.post('/api/warehouses', (req, res) => {
    const newWarehouse = req.body;
    fs.readFile(warehousesPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading warehouses file');
        }
        const warehouses = JSON.parse(data);
        newWarehouse.id = getNextId(warehouses);
        warehouses.push(newWarehouse);
        fs.writeFile(warehousesPath, JSON.stringify(warehouses, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing warehouses file');
            }
            res.send('Warehouse added successfully');
        });
    });
});

// GET endpoint to retrieve tasks
app.get('/api/tasks', (req, res) => {
    fs.readFile(tasksPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading tasks file');
        }
        res.json(JSON.parse(data));
    });
});

// POST endpoint to add a new task
app.post('/api/tasks', (req, res) => {
    const newTask = req.body;
    fs.readFile(tasksPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading tasks file');
        }
        const tasks = JSON.parse(data);
        newTask.id = getNextId(tasks);
        tasks.push(newTask);
        fs.writeFile(tasksPath, JSON.stringify(tasks, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing tasks file');
            }
            res.send('Task added successfully');
        });
    });
});

// GET endpoint to retrieve users
app.get('/api/users', (req, res) => {
    fs.readFile(usersPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading users file');
        }
        res.json(JSON.parse(data));
    });
});

// POST endpoint to add a new user
app.post('/api/users', (req, res) => {
    const newUser = req.body;
    fs.readFile(usersPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading users file');
        }
        const users = JSON.parse(data);
        newUser.id = getNextId(users);
        users.push(newUser);
        fs.writeFile(usersPath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing users file');
            }
            res.send('User added successfully');
        });
    });
});

// GET endpoint to retrieve assets
app.get('/api/assets', (req, res) => {
    fs.readFile(assetsPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading assets file');
        }
        res.json(JSON.parse(data));
    });
});

// POST endpoint to add a new asset
app.post('/api/assets', (req, res) => {
    const newAsset = req.body;
    fs.readFile(assetsPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading assets file');
        }
        const assets = JSON.parse(data);
        newAsset.id = getNextId(assets);
        assets.push(newAsset);
        fs.writeFile(assetsPath, JSON.stringify(assets, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error writing assets file');
            }
            res.send('Asset added successfully');
        });
    });
});


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
