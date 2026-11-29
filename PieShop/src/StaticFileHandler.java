import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class StaticFileHandler implements HttpHandler {
    @Override
    public void handle(HttpExchange exchange) throws IOException {
        String requestedPath = exchange.getRequestURI().getPath();

        if (requestedPath.equals("/")) {
            requestedPath = "/index.html";
        }

        if (!isAllowedPath(requestedPath)) {
            sendNotFound(exchange);
            return;
        }

        Path filePath = Path.of(".").resolve(requestedPath.substring(1));
        if (!Files.exists(filePath)) {
            sendNotFound(exchange);
            return;
        }

        byte[] content = Files.readAllBytes(filePath);
        exchange.getResponseHeaders().set(
            "Content-Type",
            contentTypeFor(requestedPath) + "; charset=utf-8"
        );
        exchange.sendResponseHeaders(200, content.length);
        exchange.getResponseBody().write(content);
        exchange.close();
    }

    private boolean isAllowedPath(String path) {
        return !path.contains("..")
            && (path.equals("/index.html")
                || path.equals("/styles.css")
                || path.equals("/app.js"));
    }

    private String contentTypeFor(String path) {
        if (path.endsWith(".css")) {
            return "text/css";
        }
        if (path.endsWith(".js")) {
            return "text/javascript";
        }
        return "text/html";
    }

    private void sendNotFound(HttpExchange exchange) throws IOException {
        byte[] message = "Not found".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(404, message.length);
        exchange.getResponseBody().write(message);
        exchange.close();
    }
}
