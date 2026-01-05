async function submitComparison() {
    const queryInput = document.getElementById('queryInput');
    const compareBtn = document.getElementById('compareBtn');
    const resultsDiv = document.getElementById('results');
    const contentDiv = document.getElementById('comparisonContent');
    
    const query = queryInput.value.trim();
    
    if (!query) {
        alert('Please enter a technical decision or comparison question.');
        return;
    }
    
    // Show loading state
    compareBtn.disabled = true;
    compareBtn.textContent = 'Analyzing...';
    resultsDiv.style.display = 'block';
    contentDiv.innerHTML = '<div class="loading">Generating comparison analysis</div>';
    
    try {
        const response = await fetch('/api/compare', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query })
        });
        
        if (!response.ok) {
            throw new Error('Failed to get comparison');
        }
        
        const data = await response.json();
        displayComparison(data.comparison);
        
    } catch (error) {
        contentDiv.innerHTML = `
            <div class="comparison-card">
                <div class="comparison-header">❌ Error</div>
                <p>Sorry, there was an error generating the comparison: ${error.message}</p>
            </div>
        `;
    } finally {
        compareBtn.disabled = false;
        compareBtn.textContent = 'Get Comparison';
    }
}

function displayComparison(comparison) {
    const contentDiv = document.getElementById('comparisonContent');
    
    const html = `
        <div class="comparison-card">
            <div class="comparison-header">🎯 Analysis Overview</div>
            <p>${comparison.analysis.overview}</p>
        </div>
        
        <div class="comparison-card">
            <div class="comparison-header">📋 Key Comparison Factors</div>
            <ul class="factor-list">
                ${comparison.analysis.factors.map(factor => `<li>${factor}</li>`).join('')}
            </ul>
        </div>
        
        <div class="comparison-card">
            <div class="comparison-header">🤔 Important Considerations</div>
            <ul class="factor-list">
                ${comparison.analysis.considerations.map(consideration => `<li>${consideration}</li>`).join('')}
            </ul>
        </div>
        
        <div class="comparison-card">
            <div class="comparison-header">⚖️ Common Tradeoffs</div>
            <ul class="factor-list">
                ${comparison.analysis.tradeoffs.map(tradeoff => `<li>${tradeoff}</li>`).join('')}
            </ul>
        </div>
        
        <div class="recommendation">
            <h3>🏁 Tech Referee Conclusion</h3>
            <p>${comparison.recommendation}</p>
        </div>
    `;
    
    contentDiv.innerHTML = html;
}

// Allow Enter key to submit
document.getElementById('queryInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitComparison();
    }
});