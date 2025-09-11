const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'User-Agent']
}));
app.use(express.json());

// Serve static files from the dist directory
app.use(express.static(path.join(process.cwd(), 'dist')));

// Data directory for storing counter files
const DATA_DIR = path.join(process.cwd(), 'data');

// Supabase configuration
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
const SUPABASE_TABLE = process.env.SUPABASE_TABLE || 'event_counters';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// Initialize data directory
async function initializeDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch (_error) {
    await fs.mkdir(DATA_DIR, { recursive: true });
    console.log('Data directory created');
  }
}

// Get counter file path for a specific item/event
function getCounterFilePath(itemName) {
  const sanitizedName = itemName.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  return path.join(DATA_DIR, `${sanitizedName}_counter.json`);
}

// Initialize counter file for an item if it doesn't exist
async function initializeItemCounter(itemName) {
  const counterFile = getCounterFilePath(itemName);
  try {
    await fs.access(counterFile);
  } catch (_error) {
    // File doesn't exist, create it
    const initialData = {
      itemName: itemName,
      count: 0,
      players: {},
      lastUpdated: new Date().toISOString(),
      created: new Date().toISOString()
    };
    await fs.writeFile(counterFile, JSON.stringify(initialData, null, 2));
    console.log(`Counter file initialized for ${itemName}`);
  }
}

// Get current count for an item
app.get('/api/counter/:itemName', async (req, res) => {
  try {
    const { itemName } = req.params;
    await initializeItemCounter(itemName);
    
    const counterFile = getCounterFilePath(itemName);
    const data = await fs.readFile(counterFile, 'utf8');
    const counter = JSON.parse(data);
    
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      itemName: counter.itemName
    });
  } catch (error) {
    console.error('Error reading counter:', error);
    res.json({ 
      count: 0, 
      lastUpdated: new Date().toISOString(),
      itemName: req.params.itemName 
    });
  }
});

// Also handle without /api prefix
app.get('/counter/:itemName', async (req, res) => {
  try {
    const { itemName } = req.params;
    await initializeItemCounter(itemName);
    
    const counterFile = getCounterFilePath(itemName);
    const data = await fs.readFile(counterFile, 'utf8');
    const counter = JSON.parse(data);
    
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      itemName: counter.itemName
    });
  } catch (error) {
    console.error('Error reading counter:', error);
    res.json({ 
      count: 0, 
      lastUpdated: new Date().toISOString(),
      itemName: req.params.itemName 
    });
  }
});

// Increment counter for a specific item
app.post('/api/counter/:itemName/increment', async (req, res) => {
  try {
    const { itemName } = req.params;
    const { playerId } = req.body;
    
    await initializeItemCounter(itemName);
    const counterFile = getCounterFilePath(itemName);
    
    let data;
    try {
      data = await fs.readFile(counterFile, 'utf8');
    } catch {
      data = JSON.stringify({
        itemName: itemName,
        count: 0,
        players: {},
        created: new Date().toISOString()
      });
    }
    
    const counter = JSON.parse(data);
    counter.count += 1;
    counter.lastUpdated = new Date().toISOString();
    counter.itemName = itemName;
    
    // Track individual player contributions
    if (!counter.players) {
      counter.players = {};
    }
    
    if (playerId) {
      counter.players[playerId] = (counter.players[playerId] || 0) + 1;
    }
    
    await fs.writeFile(counterFile, JSON.stringify(counter, null, 2));
    console.log(`${itemName} counter incremented to: ${counter.count}${playerId ? ` (Player ${playerId}: ${counter.players[playerId]})` : ''}`);
    
    // Sync to Supabase if configured
    if (supabase) {
      try {
        // Upsert a row keyed by item_name (ensure your table has unique constraint on item_name)
        await supabase
          .from(SUPABASE_TABLE)
          .upsert({
            item_name: itemName,
            count: counter.count,
            last_updated: counter.lastUpdated
          }, { onConflict: 'item_name' });
      } catch (sbErr) {
        console.error('Supabase sync failed:', sbErr);
      }
    }
    
    // Return both global and player-specific counts
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      playerCount: playerId ? counter.players[playerId] : 0,
      itemName: itemName
    });
  } catch (error) {
    console.error('Error incrementing counter:', error);
    res.status(500).json({ error: 'Failed to increment counter' });
  }
});

// Also handle without /api prefix
app.post('/counter/:itemName/increment', async (req, res) => {
  try {
    const { itemName } = req.params;
    const { playerId } = req.body;
    
    await initializeItemCounter(itemName);
    const counterFile = getCounterFilePath(itemName);
    
    let data;
    try {
      data = await fs.readFile(counterFile, 'utf8');
    } catch {
      data = JSON.stringify({
        itemName: itemName,
        count: 0,
        players: {},
        created: new Date().toISOString()
      });
    }
    
    const counter = JSON.parse(data);
    counter.count += 1;
    counter.lastUpdated = new Date().toISOString();
    counter.itemName = itemName;
    
    // Track individual player contributions
    if (!counter.players) {
      counter.players = {};
    }
    
    if (playerId) {
      counter.players[playerId] = (counter.players[playerId] || 0) + 1;
    }
    
    await fs.writeFile(counterFile, JSON.stringify(counter, null, 2));
    console.log(`${itemName} counter incremented to: ${counter.count}${playerId ? ` (Player ${playerId}: ${counter.players[playerId]})` : ''}`);
    
    // Sync to Supabase if configured
    if (supabase) {
      try {
        // Upsert a row keyed by item_name (ensure your table has unique constraint on item_name)
        await supabase
          .from(SUPABASE_TABLE)
          .upsert({
            item_name: itemName,
            count: counter.count,
            last_updated: counter.lastUpdated
          }, { onConflict: 'item_name' });
      } catch (sbErr) {
        console.error('Supabase sync failed:', sbErr);
      }
    }
    
    // Return both global and player-specific counts
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      playerCount: playerId ? counter.players[playerId] : 0,
      itemName: itemName
    });
  } catch (error) {
    console.error('Error incrementing counter:', error);
    res.status(500).json({ error: 'Failed to increment counter' });
  }
});

// Get player-specific count for an item
app.get('/api/counter/:itemName/player/:playerId', async (req, res) => {
  try {
    const { itemName, playerId } = req.params;
    await initializeItemCounter(itemName);
    
    const counterFile = getCounterFilePath(itemName);
    const data = await fs.readFile(counterFile, 'utf8');
    const counter = JSON.parse(data);
    
    const playerCount = counter.players && counter.players[playerId] ? counter.players[playerId] : 0;
    
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      playerCount: playerCount,
      playerId: playerId,
      itemName: itemName
    });
  } catch (error) {
    console.error('Error reading player counter:', error);
    res.json({ 
      count: 0, 
      lastUpdated: new Date().toISOString(), 
      playerCount: 0, 
      playerId: req.params.playerId,
      itemName: req.params.itemName 
    });
  }
});

// Also handle without /api prefix
app.get('/counter/:itemName/player/:playerId', async (req, res) => {
  try {
    const { itemName, playerId } = req.params;
    await initializeItemCounter(itemName);
    
    const counterFile = getCounterFilePath(itemName);
    const data = await fs.readFile(counterFile, 'utf8');
    const counter = JSON.parse(data);
    
    const playerCount = counter.players && counter.players[playerId] ? counter.players[playerId] : 0;
    
    res.json({
      count: counter.count,
      lastUpdated: counter.lastUpdated,
      playerCount: playerCount,
      playerId: playerId,
      itemName: itemName
    });
  } catch (error) {
    console.error('Error reading player counter:', error);
    res.json({ 
      count: 0, 
      lastUpdated: new Date().toISOString(), 
      playerCount: 0, 
      playerId: req.params.playerId,
      itemName: req.params.itemName 
    });
  }
});

// Get all item counters (for admin/overview)
app.get('/api/counters', async (req, res) => {
  try {
    const files = await fs.readdir(DATA_DIR);
    const counterFiles = files.filter(file => file.endsWith('_counter.json'));
    
    const counters = [];
    for (const file of counterFiles) {
      try {
        const data = await fs.readFile(path.join(DATA_DIR, file), 'utf8');
        const counter = JSON.parse(data);
        counters.push({
          itemName: counter.itemName,
          count: counter.count,
          lastUpdated: counter.lastUpdated,
          playerCount: Object.keys(counter.players || {}).length
        });
      } catch (error) {
        console.error(`Error reading ${file}:`, error);
      }
    }
    
    res.json(counters);
  } catch (error) {
    console.error('Error reading counters:', error);
    res.json([]);
  }
});

// Also handle without /api prefix
app.get('/counters', async (req, res) => {
  try {
    const files = await fs.readdir(DATA_DIR);
    const counterFiles = files.filter(file => file.endsWith('_counter.json'));
    
    const counters = [];
    for (const file of counterFiles) {
      try {
        const data = await fs.readFile(path.join(DATA_DIR, file), 'utf8');
        const counter = JSON.parse(data);
        counters.push({
          itemName: counter.itemName,
          count: counter.count,
          lastUpdated: counter.lastUpdated,
          playerCount: Object.keys(counter.players || {}).length
        });
      } catch (error) {
        console.error(`Error reading ${file}:`, error);
      }
    }
    
    res.json(counters);
  } catch (error) {
    console.error('Error reading counters:', error);
    res.json([]);
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Also handle without /api prefix
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Debug endpoint
app.get('/debug', (req, res) => {
  res.json({ 
    message: 'GENERIC COUNTER API IS WORKING!', 
    timestamp: new Date().toISOString(),
    server: 'Express.js Generic Counter API',
    endpoints: [
      'GET /counter/:itemName',
      'POST /counter/:itemName/increment',
      'GET /counter/:itemName/player/:playerId',
      'GET /counters',
      'GET /health'
    ]
  });
});

// Initialize and start server
initializeDataDir().then(() => {
  app.listen(PORT, () => {
    console.log(`Generic Counter server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`Debug endpoint: http://localhost:${PORT}/debug`);
    console.log(`Example endpoints:`);
    console.log(`  GET http://localhost:${PORT}/counter/my-event`);
    console.log(`  POST http://localhost:${PORT}/counter/my-event/increment`);
    console.log(`  GET http://localhost:${PORT}/counter/my-event/player/player123`);
    console.log(`  GET http://localhost:${PORT}/counters`);
  });
}).catch(error => {
  console.error('Failed to initialize server:', error);
});
