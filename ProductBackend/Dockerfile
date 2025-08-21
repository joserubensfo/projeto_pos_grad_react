# Etapa 1: Build da aplicação
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copiar solução e projeto
COPY ProductsBackend.sln ./
COPY ./ProductsBackend/*.csproj ./ProductBackend/

# Restaurar pacotes
RUN dotnet restore ./ProductBackend/ProductsBackend.csproj

# Copiar o restante do código
COPY ProductsBackend/. ./ProductBackend/

# Publicar
RUN dotnet publish ProductBackend/ProductsBackend.csproj -c Release -o /app

# Etapa 2: Imagem final
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app ./

# Copiar script wait-for-it
COPY wait-for-it.sh /wait-for-it.sh
RUN chmod +x /wait-for-it.sh

EXPOSE 5000
EXPOSE 5001

ENTRYPOINT ["/wait-for-it.sh", "db:5432", "--", "dotnet", "ProductsBackend.dll"]