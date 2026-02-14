FROM eclipse-temurin:17-jre

ENV SONAR_VERSION=9.9.3.79811

RUN apt-get update && \
  apt-get install -y wget unzip curl && \
  rm -rf /var/lib/apt/lists/*

# Criar usuário sonar
RUN groupadd -r sonar && useradd -r -g sonar sonar

WORKDIR /opt

RUN wget https://binaries.sonarsource.com/Distribution/sonarqube/sonarqube-${SONAR_VERSION}.zip && \
  unzip sonarqube-${SONAR_VERSION}.zip && \
  mv sonarqube-${SONAR_VERSION} sonarqube && \
  rm sonarqube-${SONAR_VERSION}.zip

# Ajustar permissões
RUN chown -R sonar:sonar /opt/sonarqube

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 9000

USER sonar

ENTRYPOINT ["/entrypoint.sh"]
