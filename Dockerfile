FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Build the frontend
RUN npm run build

# Expose port (Cloud Run sets PORT env variable, defaulting to 8080)
ENV PORT=8080
EXPOSE 8080

# Start the server using tsx
CMD ["npx", "tsx", "server.ts"]
