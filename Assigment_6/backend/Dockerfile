FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Generate prisma client only once (not every restart)
RUN npx prisma generate

# MongoDB Should connect to the current MongoDB of Container

EXPOSE 3001

# Fix memory leak inside Docker
ENV NODE_OPTIONS="--max-old-space-size=4096"

CMD ["npm", "run", "dev"]
