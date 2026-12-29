FROM library/postgres
ENV POSTGRES_USER=admin
ENV POSTGRES_PASSWORD=admin
ENV POSTGRES_DB=pokecards
EXPOSE 5432
COPY src/infrastructure/adapters/out/persistence/postgres/init.sql /docker-entrypoint-initdb.d/
VOLUME /opt/dbcustompost:/var/lib/postgresql/data
