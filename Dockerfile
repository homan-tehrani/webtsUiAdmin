FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json yarn.lock ./
COPY ckeditor ./ckeditor
RUN yarn install --frozen-lockfile --non-interactive --production=false
COPY . .
RUN yarn build

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
