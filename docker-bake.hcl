variable "REGISTRY" {
  default = "ghcr.io/nimec01"
}

variable "VERSION" {
  default = "dev"
}

variable "LATEST" {
  default = false
}

group "default" {
  targets = ["api", "frontend"]
}

target "api" {
  context    = "."
  dockerfile = "./dockerfiles/Dockerfile.hono-api"
  platforms  = ["linux/amd64", "linux/arm64"]
  tags = concat(
    ["${REGISTRY}/foodie/api:${VERSION}"],
    LATEST ? ["${REGISTRY}/foodie/api:latest"] : []
  )
}

target "frontend" {
  context    = "."
  dockerfile = "./dockerfiles/Dockerfile.nuxt-frontend"
  platforms  = ["linux/amd64", "linux/arm64"]
  tags = concat(
    ["${REGISTRY}/foodie/frontend:${VERSION}"],
    LATEST ? ["${REGISTRY}/foodie/frontend:latest"] : []
  )
}
