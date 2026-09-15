FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -q package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/telemetry-api-1.0.0.jar app.jar
EXPOSE 8087
CMD ["java", "-jar", "app.jar", "--server.port=8087"]
