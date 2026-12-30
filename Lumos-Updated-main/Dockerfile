FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY *.html *.css *.js *.pdf robots.txt sitemap.xml /usr/share/nginx/html/
COPY lib /usr/share/nginx/html/lib
COPY static /usr/share/nginx/html/static
EXPOSE 8080
CMD ["sh", "-c", "sed -i 's/listen  *80;/listen 8080;/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
