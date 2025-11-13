1. Build image
```
docker build . -t sidecar-experiment --file Dockerfile.main
```

2. Deploy the pod with the sidecar to Kubernetes
```
kubectl apply -f k8s-deployment.yml
```

3. Create port-forwards in the Kubernetes cluster to reach the containers from you local machine.

4. Call the `/talk-with-other-service` endpoint
```
Expected response: {"otherResponse": "<UUID VALUE>"}
```