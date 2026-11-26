# Microservices & Automated CI/CD Pipeline (CI54)

Two-service Node.js decomposition (`customer-service` on port `3000` and `employee-service` on port `3001`) with Docker containerization, AWS CodeBuild `buildspec.yml`, ECS `imagedefinitions.json` artifact generation, and GitHub Actions CI/CD verification.

## Team
- Harsh Pandey (`1MS24CI050`)
- Maulik Tondwal (`1MS24CI070`)
- Ashwath G Hegde (`1MS25CI404`)
- Harsh Prakash (`1MS24CI051`)

## Quick Local Run
```powershell
docker build -t customer-service:latest services/customer-service
docker build -t employee-service:latest services/employee-service
docker run -d --name customer-service --label task=Student-Microservices-Service -p 3000:3000 customer-service:latest
docker run -d --name employee-service --label task=Student-Microservices-Service -p 3001:3001 employee-service:latest
curl.exe -s http://localhost:3000/health
curl.exe -s http://localhost:3001/health
```
