FROM python:3.11-slim

WORKDIR /app

# Install dependencies
RUN pip install --no-cache-dir websockets

# Copy agent code
COPY server.py .
COPY evaluator.py .
COPY live_evaluator.py .
COPY data/ ./data/

# Expose WebSocket port
EXPOSE 8080

ENV WS_HOST=0.0.0.0
ENV WS_PORT=8080

# Run the server
CMD ["python3", "server.py"]