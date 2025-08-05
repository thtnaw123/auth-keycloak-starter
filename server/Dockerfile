FROM node:18-alpine AS builder

RUN npm install -g nodemon

WORKDIR /server

COPY package.json .

RUN npm install

COPY . .    

EXPOSE 3000

CMD ["npm","run","start"] 