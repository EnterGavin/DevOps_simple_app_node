# Use Node base ARM64 (Mac M1/M2)
FROM node:20-bullseye

# Instalar Java (necessário para Sonar Scanner)
RUN apt-get update && \
  apt-get install -y openjdk-17-jre curl unzip git && \
  rm -rf /var/lib/apt/lists/*

# Criar diretório de trabalho
WORKDIR /workspace

# Instalar Sonar Scanner CLI nativo ARM via npm
# OBS: isso instala a versão ARM via pacote npm community
RUN npm install -g sonarqube-scanner

# Garantir PATH (npm global bin)
ENV PATH=/usr/local/bin:$PATH

# Entrypoint interativo
CMD ["bash"]
