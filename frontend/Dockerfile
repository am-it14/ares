FROM node:18-alpine

ENV BACKEND_URL=http://0.0.0.0:4000

ADD . /app

WORKDIR /app

RUN npm install

ENTRYPOINT [ "npm" ]

CMD ["start"]