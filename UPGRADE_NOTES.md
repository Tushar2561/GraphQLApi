This project was programmatically upgraded by ChatGPT to add:
- Apollo Server integration (src/server/server.js)
- DataLoader for category batching (src/dataloaders/categoryLoader.js)
- JWT helpers (src/utils/auth.js)
- Projection helper (src/utils/projection.js)
- Basic pagination/filtering in resolvers (src/resolvers/main.js)
- Seed script (src/dev/seed.js)
- Dockerfile and docker-compose.yml
- Minimal SDL at src/schemas/schema.gql

The changes are intended to be a starting point. You should:
- Review and adapt model imports (the original project organizes models differently).
- Install new dependencies: npm install
- Run seed: npm run seed
- Start with Docker Compose: docker-compose up --build
