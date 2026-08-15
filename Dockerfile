FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY . .

RUN dotnet restore CalculadoraVerniz.API/CalculadoraVerniz.API.csproj

RUN dotnet publish CalculadoraVerniz.API/CalculadoraVerniz.API.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0

WORKDIR /app

COPY --from=build /app/publish .

ENV DOTNET_USE_POLLING_FILE_WATCHER=1
ENV ASPNETCORE_hostBuilder__reloadConfigOnChange=false

EXPOSE 8080

ENTRYPOINT ["dotnet", "CalculadoraVerniz.API.dll"]