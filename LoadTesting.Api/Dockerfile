FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# copy csproj and restore
COPY ["LoadTesting.Api/LoadTesting.Api.csproj", "LoadTesting.Api/"]
RUN dotnet restore "LoadTesting.Api/LoadTesting.Api.csproj"

# copy the rest of the source
COPY . .
WORKDIR /src/LoadTesting.Api
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "LoadTesting.Api.dll"]
