FROM node:14
RUN apt-get update && apt-get install -y telnet
USER root
EXPOSE 23 80
