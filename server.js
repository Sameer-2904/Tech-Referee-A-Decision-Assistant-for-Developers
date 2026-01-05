const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Load product.md context
function loadProductContext() {
  try {
    const contextPath = path.join(__dirname, 'product.md');
    return fs.readFileSync(contextPath, 'utf8');
  } catch (error) {
    console.error('Error loading product.md:', error.message);
    return 'Context file not found. Please ensure product.md exists in the project root.';
  }
}

// API endpoint for comparisons
app.post('/api/compare', (req, res) => {
  const { query } = req.body;
  
  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const context = loadProductContext();
  
  // Simple comparison logic based on context
  const comparison = generateComparison(query, context);
  
  res.json({ comparison });
});

function generateComparison(query, context) {
  // Extract comparison framework from context
  const lines = context.split('\n');
  let framework = {};
  let currentSection = '';
  
  for (const line of lines) {
    if (line.startsWith('##')) {
      currentSection = line.replace('##', '').trim().toLowerCase();
      framework[currentSection] = [];
    } else if (line.startsWith('-') && currentSection) {
      framework[currentSection].push(line.replace('-', '').trim());
    }
  }
  
  // Generate structured comparison
  return {
    query: query,
    timestamp: new Date().toISOString(),
    analysis: {
      overview: `Comparing options for: ${query}`,
      factors: framework['comparison factors'] || [],
      considerations: framework['key considerations'] || [],
      tradeoffs: framework['common tradeoffs'] || []
    },
    recommendation: "As your Tech Referee, I've outlined the key factors above. The best choice depends on your specific context, priorities, and constraints."
  };
}

app.listen(PORT, () => {
  console.log(`Tech Referee server running on http://localhost:${PORT}`);
});