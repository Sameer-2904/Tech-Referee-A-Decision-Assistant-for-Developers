# Tech Referee 🏁

A web-based decision assistant that compares technical options and explains trade-offs instead of giving single answers.

## What It Does

Tech Referee acts as a neutral technical referee, helping you understand the pros, cons, and trade-offs between different technology choices. Instead of telling you what to choose, it gives you the information you need to make informed decisions.

## Key Features

- **Neutral Analysis**: No bias toward any particular technology
- **Side-by-Side Comparisons**: Clear breakdown of options
- **Context-Driven**: All comparison logic comes from `product.md`
- **Trade-off Focused**: Explains what you gain and lose with each choice
- **Decision Support**: Helps you decide, doesn't decide for you

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

4. **Ask a comparison question:**
   - "EC2 vs Lambda for a startup with low budget?"
   - "REST vs GraphQL for a mobile app?"
   - "SQL vs NoSQL for analytics?"

## How It Works

1. **Context-Driven**: All comparison behavior comes from `product.md`
2. **No Hardcoded Rules**: The system reads the context file for every query
3. **Structured Analysis**: Provides consistent comparison framework
4. **Educational**: Focuses on helping you understand, not choosing for you

## Project Structure

```
tech-referee/
├── server.js           # Express server
├── package.json        # Dependencies
├── product.md          # Comparison context and rules
├── public/
│   ├── index.html      # Frontend interface
│   ├── style.css       # Styling
│   └── script.js       # Frontend logic
├── .kiro/              # Kiro IDE settings
└── README.md           # This file
```

## Customizing Comparisons

Edit `product.md` to modify how Tech Referee analyzes decisions:

- **Comparison Factors**: What aspects to evaluate
- **Key Considerations**: Important context questions
- **Common Tradeoffs**: Typical decision patterns
- **Response Structure**: How to format answers

## Example Usage

**Input:** "Should I use React or Vue for my first web app?"

**Output:** Tech Referee will analyze:
- Learning curve and documentation
- Community support and job market
- Performance characteristics
- Ecosystem and tooling
- Long-term maintenance considerations

## Development

The system is designed to be:
- **Beginner-friendly**: Simple Node.js + Express setup
- **Maintainable**: Clear separation of concerns
- **Extensible**: Easy to modify comparison logic via `product.md`
- **GitHub-ready**: Includes proper project structure and documentation

## License

MIT License - feel free to use and modify as needed.

---

*Tech Referee: Because the best technical decisions come from understanding trade-offs, not following trends.*