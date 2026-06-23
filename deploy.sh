#!/usr/bin/env bash
# Build the Ban Kota image, load it into containerd's k8s.io namespace (this is a
# single-node cluster with no registry), and roll out the Deployment.
#
# Usage: ./deploy.sh [VERSION]
#   VERSION defaults to an auto-incremented patch of the currently deployed tag.
set -euo pipefail

NS=atomic-habits
APP=atomic-habits
IMAGE=localhost/atomic-habits
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Figure out the next version tag.
if [[ "${1:-}" != "" ]]; then
  VER="$1"
else
  CUR=$(kubectl get deploy "$APP" -n "$NS" -o jsonpath='{.spec.template.spec.containers[0].image}' 2>/dev/null | sed "s#.*:##" || true)
  if [[ "$CUR" =~ ^([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
    VER="${BASH_REMATCH[1]}.${BASH_REMATCH[2]}.$(( BASH_REMATCH[3] + 1 ))"
  else
    VER="0.2.0"
  fi
fi
TAG="$IMAGE:$VER"
echo "==> Building $TAG"
sudo docker build -t "$TAG" "$ROOT/server"

echo "==> Loading into containerd (k8s.io namespace)"
TMP=$(mktemp /tmp/atomic-habits.XXXXXX.tar)
sudo docker save "$TAG" -o "$TMP"
sudo ctr -n k8s.io images import "$TMP"
sudo rm -f "$TMP"

echo "==> Applying manifests"
kubectl apply -f "$ROOT/k8s/atomic-habits.yaml"

echo "==> Rolling out $TAG"
kubectl set image "deploy/$APP" "$APP=$TAG" -n "$NS"
kubectl rollout status "deploy/$APP" -n "$NS" --timeout=120s

echo "==> Done. https://atomic-habits.wheelscities.online"
