
# Network Analysis – HealthNear

## 1. HTTP Request

The website uses the GET method to request the data.json file.

- Request Method: GET
- Status Code: 200 OK
- Resource: data.json

GET is used to retrieve information from the server. Status 200 means the request was successful.

## 2. Response Headers

The following response headers were observed:

| Header | Value | Meaning |
|---|---|---|
| Content-Type | application/json; charset=utf-8 | The response contains JSON data. |
| Cache-Control | max-age=600 | The browser may cache the response for 600 seconds. |
| Last-Modified | Sun, 20 Dec 2026 14:30:52 GMT | Shows the last modification time of the file. |

## 3. Browser Cache

During testing, Chrome displayed 200 OK (from disk cache) for data.json.

This means the browser loaded a previously saved copy instead of downloading the file again.

A 304 Not Modified response was not observed during my test.

## 4. URL Anatomy

Website URL:
https://prakritigautam86-prog.github.io/sdg-local-impact/

- Protocol: HTTPS
- Domain: prakritigautam86-prog.github.io
- Path: /sdg-local-impact/
- Resource: index.html

HTTPS provides an encrypted connection between the browser and website.

## 5. DNS Lookup

The domain github.io is associated with GitHub Pages hosting.

The nslookup command can be used to find the IP addresses associated with a domain.

Command used: nslookup github.io

DNS Server: 192.168.0.1

Domain: github.io

IP Addresses:
- 185.199.111.153
- 185.199.110.153
- 185.199.109.153
- 185.199.108.153


## 6. Static and Dynamic Websites

HealthNear is a static website because it uses HTML, CSS and JavaScript files hosted on GitHub Pages.

JavaScript makes the website interactive by providing search, filtering, sorting and favourites.

The website does not use a server-side database.
