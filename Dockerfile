# Use the official lightweight Node.js 20 LTS image as the base
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
# This leverages Docker's cache layers for faster subsequent builds
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy the rest of your application source code
COPY . .

# Expose the port your Express app runs on
EXPOSE 3000

# Define the command to run your application
CMD [ "node", "server.js" ]
