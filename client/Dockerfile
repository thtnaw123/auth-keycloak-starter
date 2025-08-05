FROM node:20-alpine AS builder

WORKDIR /client

COPY package.json .

RUN npm install

COPY . .    

EXPOSE 5173

CMD ["npm","run","dev"] 