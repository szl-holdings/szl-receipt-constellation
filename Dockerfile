FROM nginx:alpine
COPY default.conf /etc/nginx/conf.d/default.conf
COPY index.html style.css data.js app.js szl_receipt_feed_client.js szl-holo-v2.js szl-holo-v2.css receipt-feed.public.json space_node_map.json .szl-source-revision /usr/share/nginx/html/
COPY assets/ holo/ /usr/share/nginx/html/
EXPOSE 7860
CMD ["nginx", "-g", "daemon off;"]
