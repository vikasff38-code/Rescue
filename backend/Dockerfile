FROM maven:3.9-eclipse-temurin-17 AS builder

WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine AS runtime

WORKDIR /app
RUN apk add --no-cache wget
COPY --from=builder /app/target/student-management-backend-*.jar /app/app.jar

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD wget --quiet --tries=1 --spider "http://127.0.0.1:8080/api/students?page=0&size=1&sortBy=id&sortDir=asc" || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
