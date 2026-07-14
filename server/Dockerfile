FROM node:24.15.0-slim
WORKDIR /server
COPY package*.json ./
RUN npm ci
COPY . .
ENV PORT=8000
ENV MONGO_URL=mongodb://host.docker.internal:27017/mern
EXPOSE 8000
CMD ["npm", "start"]