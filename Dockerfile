FROM scratch
COPY --chown=65532:65532 packaging/data/ /data/
COPY bin/linux/carvanak /carvanak
COPY bin/linux/ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/carvanak","-addr",":8080","-data","/data"]
