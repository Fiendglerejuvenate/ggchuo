# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
FROM node:20-slim

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

CMD ["npm", "run", "dev"]
